/* The interactive endoscope view. The tissue is pre-rendered with depth and object maps, the instruments are drawn live.
   Every annotation is computed from the scene. Without WebGL 2 the still image stays in place. */
(function () {
  "use strict";
  const root = document.getElementById("scope"); if (!root) return;
  const $ = s => root.querySelector(s), $$ = s => Array.from(root.querySelectorAll(s));
  const view = $(".scope__view"), canvas = $("canvas"), svg = $(".scope__ann"), tagBox = $(".scope__tags");
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  /* ---------- scene ---------- */
  const TX = .70, TY = .56, Z0 = 2.8, Z1 = 7.4, W = 1000, H = 800, RAD = 456, DIR = "assets/img/scope/";
  const HOOK = 0, GRASPER = 1, CLIPPER = 2, IRRIGATOR = 3;
  const TOOL = ["Hook", "Grasper", "Clipper", "Irrigator"];
  const PART = ["abdominal wall", "liver", "gallbladder", "fat", "connective tissue", "cystic duct", "cystic artery", "clip", "specimen bag", "liver bed"];
  const PIVOT = [[-4.7, -2.7, 1.1], [4.9, 2.5, 1.2]];
  /* plate, instrument, points it visits, resting point of the second grasper */
  const PHASES = [
    { plate: "intact", tool: GRASPER, path: [[.50, .66], [.42, .60], [.34, .70], [.46, .74], [.56, .60]], hold: [.655, .27] },
    { plate: "intact", tool: HOOK, path: [[.47, .68], [.42, .63], [.40, .73], [.45, .75], [.49, .70]], hold: [.655, .27] },
    { plate: "clipped", tool: CLIPPER, path: [[.44, .75], [.42, .73], [.46, .62], [.45, .70]], hold: [.655, .27] },
    { plate: "lifted", tool: HOOK, path: [[.54, .60], [.52, .47], [.51, .35], [.53, .25], [.50, .44], [.55, .64]], hold: [.665, .27] },
    { plate: "bag", tool: GRASPER, path: [[.50, .62], [.44, .70], [.38, .77], [.48, .72], [.57, .60]], hold: [.665, .50] },
    { plate: "bare", tool: IRRIGATOR, path: [[.57, .30], [.52, .42], [.60, .48], [.51, .60], [.58, .62], [.62, .36]], hold: [.76, .40] },
    { plate: "bag", tool: GRASPER, path: [[.62, .46], [.58, .52], [.64, .56], [.60, .50]], hold: [.70, .60] }
  ];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const px = p => [(p[0] / p[2] / TX * .5 + .5) * W, (.5 - p[1] / p[2] / TY * .5) * H];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- shaders ---------- */
  const VS = "#version 300 es\nin vec2 a;out vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
  const FS = `#version 300 es
precision highp float; precision highp int;
in vec2 uv; out vec4 o;
uniform sampler2D colA,colB,mapA,mapB; uniform float mixB,time,seg,dep,all,pix;
uniform vec3 tip[2],U[2],V[2],Wd[2]; uniform int kind[2]; uniform float gap[2]; uniform vec2 pull; uniform float press;
const vec2 T=vec2(${TX.toFixed(2)},${TY.toFixed(2)}); const vec3 LP=vec3(.55,.75,.15);
const float Z0=${Z0.toFixed(1)},Z1=${Z1.toFixed(1)};
vec2 toUv(vec3 p){vec2 q=p.xy/p.z/T;return vec2(q.x*.5+.5,.5-q.y*.5);}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float cyl(vec3 p,float a,float b,float r){vec2 d=vec2(length(p.yz)-r,abs(p.x-(a+b)*.5)-(b-a)*.5);return length(max(d,0.))+min(max(d.x,d.y),0.);}
/* distance and material: 0 coated shaft, 1 ceramic, 2 steel, 3 pale shaft */
vec2 tool(vec3 p,int i){
  vec3 q=p-tip[i];q=vec3(dot(q,U[i]),dot(q,V[i]),dot(q,Wd[i]));int k=kind[i];vec2 r;
  if(k==0){
    r=vec2(cyl(q,-7.,-.64,.118)-.012,0.);float c=cyl(q,-.64,-.46,.082)-.014;if(c<r.x)r=vec2(c,1.);
    float s=min(cap(q,vec3(-.48,0,0),vec3(-.02,0,0),.030),cap(q,vec3(-.02,0,0),vec3(.01,0,.17),.030));if(s<r.x)r=vec2(s,2.);return r;}
  if(k==3){
    r=vec2(max(cyl(q,-7.,0.,.088),-cyl(q,-.2,.2,.060)),2.);
    vec3 h=q;h.x=mod(h.x+.06,.12)-.06;if(q.x>-.42&&q.x<-.07)r.x=max(r.x,-min(length(h.xy)-.024,length(h.xz)-.024));return r;}
  float pale=k==2?1.:0.,R=k==2?.128:.112;
  r=vec2(cyl(q,-7.,-.56,R)-.012,pale>.5?3.:0.);
  float c=cyl(q,-.57,-.42,R-.030)-.008;if(c<r.x)r=vec2(c,2.);
  float L=k==2?.215:.205;
  for(int s=-1;s<=1;s+=2){float f=float(s),a=gap[i]*f;vec3 j=q-vec3(-.43,0,0);j.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*j.xy;
    float w=mix(.062,.034,clamp(j.x/(2.*L),0.,1.));vec3 b=j-vec3(L,f*.026,0.);
    if(k==2)b.y-=f*.030*smoothstep(-.1,.1,b.x);
    float d=box(b,vec3(L,.014,w))-.010;if(k==1&&j.x>.08)d+=.0035*sin(j.x*95.);if(d<r.x)r=vec2(d*.9,2.);}
  return r;}
/* closest distance of two segments, x distance, y position along the first */
vec2 seg2(vec3 p1,vec3 q1,vec3 p2,vec3 q2){vec3 d1=q1-p1,d2=q2-p2,r=p1-p2;float a=dot(d1,d1),e=dot(d2,d2),f=dot(d2,r),c=dot(d1,r),b=dot(d1,d2),D=a*e-b*b;
  float s=clamp((b*f-c*e)/max(D,1e-5),0.,1.),t=clamp((b*s+f)/e,0.,1.);s=clamp((b*t-c)/a,0.,1.);return vec2(length(p1+d1*s-p2-d2*t),s);}
float shade(vec3 P,int i){
  vec3 A=tip[i]-U[i]*6.,B=tip[i]-U[i]*.5;float r=kind[i]==3?.09:.13;
  vec2 h=seg2(P,LP,A,B);float w=.02+.30*h.y/(1.05-h.y);float s=smoothstep(r-w,r+w,h.x);
  h=seg2(P,LP,B,tip[i]);w=.015+.30*h.y/(1.05-h.y);float r2=kind[i]==0?.035:.07;return s*mix(smoothstep(r2-w,r2+w,h.x),1.,clamp(w*3.,0.,.8));}
const vec3 C[10]=vec3[10](vec3(.45,.22,.27),vec3(.82,.33,.24),vec3(.72,.86,.38),vec3(.98,.78,.30),vec3(.80,.52,.50),vec3(.35,.80,.84),vec3(1.,.28,.36),vec3(.86,.92,.95),vec3(.76,.70,1.),vec3(.62,.12,.22));
vec3 magma(float t){t=clamp(t,0.,1.);vec3 a=vec3(-.002,-.0007,-.0054),b=vec3(.2517,.6775,2.4940),c=vec3(8.3537,-3.5777,.3145),d=vec3(-27.6688,14.2647,-13.6492),e=vec3(52.1761,-27.9436,12.9442),f=vec3(-50.7685,29.0466,4.2342),g=vec3(18.6557,-11.4898,-5.6020);
  return clamp(a+t*(b+t*(c+t*(d+t*(e+t*(f+t*g))))),0.,1.);}
vec4 maps(vec2 u){return mixB<.5?texture(mapA,u):texture(mapB,u);}
int idAt(ivec2 i){ivec2 s=textureSize(mapA,0);i=clamp(i,ivec2(0),s-1);vec4 v=mixB<.5?texelFetch(mapA,i,0):texelFetch(mapB,i,0);return int(v.r*255./25.+.5);}
vec3 plate(vec2 u,float l){return mix(textureLod(colA,u,l).rgb,textureLod(colB,u,l).rgb,mixB);}
void main(){
  vec2 e=(uv-.5)*vec2(${W}.,${H}.);float rad=length(e),edge=1.-smoothstep(${RAD - 2}.,${RAD + 1}.,rad);if(edge<=0.){o=vec4(0.);return;}
  vec3 rd=vec3((uv.x*2.-1.)*T.x,(1.-uv.y*2.)*T.y,1.);
  /* tissue, gently moved by breathing, the held fundus and the pressing tip */
  vec2 asp=vec2(1.25,1.),u=uv,a0=toUv(tip[0]),a1=toUv(tip[1]);
  vec2 d1=(uv-a1)*asp,d0=(uv-a0)*asp;
  u-=pull*exp(-dot(d1,d1)/.030);u+=d0/asp*.22*press*exp(-dot(d0,d0)/.0011);
  u.y+=.0022*sin(time*1.5)*smoothstep(1.,.1,uv.y);
  vec4 m=maps(u);float z=mix(Z0,Z1,m.g);vec3 P=rd*z;vec3 col=plate(u,0.);
  float sh=shade(P,0)*shade(P,1);sh=mix(.30,1.,sh);
  float near=min(tool(P,0).x,tool(P,1).x);sh*=mix(.55,1.,smoothstep(-.02,.20,near));
  col=pow(pow(col,vec3(2.2))*sh,vec3(1./2.2));
  /* object colours with smooth borders */
  vec2 ts=vec2(textureSize(mapA,0)),g=u*ts-.5;ivec2 b=ivec2(floor(g));vec2 f=fract(g);
  int i00=idAt(b),i10=idAt(b+ivec2(1,0)),i01=idAt(b+ivec2(0,1)),i11=idAt(b+ivec2(1,1));
  vec3 cls=mix(mix(C[i00],C[i10],f.x),mix(C[i01],C[i11],f.x),f.y);
  float lum=dot(col,vec3(.3,.59,.11)),ln=0.,go=0.;int c0=idAt(ivec2(g+.5));
  for(int k=0;k<8;k++){float an=float(k)*.7854;int c=idAt(ivec2(g+.5+vec2(cos(an),sin(an))*pix*1.7*ts.x/${W}.));if(c!=c0)ln+=.25;if((c==2)!=(c0==2))go+=.25;}
  col=mix(col,cls*(.30+1.05*lum),.80*seg);col=mix(col,vec3(1.),min(ln,1.)*.75*seg);
  if(all>0.)col=mix(col,vec3(1.),min(go,1.)*.95*all);
  /* instruments */
  float rl=length(rd),al=0.;vec3 tc=vec3(0.);float tz=9.;
  for(int i=0;i<2;i++){
    vec2 q=seg2(vec3(0.),rd*7.5,tip[i]-U[i]*6.,tip[i]);if(q.x>.42)continue;
    float t=max(.7,q.y*7.5-3.6),mn=1e3,mt=t;vec2 s=vec2(1.);bool hit=false;float ps=.0014*pix;
    for(int k=0;k<72;k++){s=tool(rd*t,i);if(s.x/t<mn){mn=s.x/t;mt=t;}if(s.x<ps*.35*t){hit=true;break;}t+=s.x*.95/rl;if(t>7.5)break;}
    float cov=hit?1.:clamp(1.-mn/ps,0.,1.);if(cov<=0.||mt>tz)continue;
    float vis=1.-smoothstep(z,z+.05,mt);cov*=vis;if(cov<=0.)continue;
    vec3 p=rd*mt;vec2 h=vec2(.0025,-.0025);
    vec3 n=normalize(h.xyy*tool(p+h.xyy,i).x+h.yyx*tool(p+h.yyx,i).x+h.yxy*tool(p+h.yxy,i).x+h.xxx*tool(p+h.xxx,i).x);
    float mat=tool(p,i).y;vec3 v=normalize(-rd),l=LP-p;float ld=length(l);l/=ld;float nl=max(dot(n,l),0.),fre=pow(1.-max(dot(n,v),0.),5.);
    vec3 r=reflect(-v,n);vec3 ep=r.z>.05?p+r*(5.6-p.z)/r.z:p+r*2.;vec2 eu=r.z>.05?toUv(ep):vec2(.5)+r.xy*.5;
    vec3 env=pow(plate(clamp(eu,.03,.97),mat==2.?4.:5.5),vec3(2.2))*(r.z>.0?1.:.35);
    float at=9./(ld*ld);vec3 hv=normalize(l+v);float nh=max(dot(n,hv),0.);vec3 L;
    if(mat==2.){float x=dot(p-tip[i],U[i]);L=env*.55+vec3(.56,.60,.63)*(.16+.62*nl*at)*.62+vec3(1.)*pow(nh,120.)*3.*at+vec3(1.)*pow(nh,16.)*.45*at+env*fre*.6;}
    else if(mat==1.)L=vec3(.80,.76,.68)*(.10+.62*nl*at)+pow(nh,60.)*.6*at+env*.12;
    else if(mat==3.)L=vec3(.62,.64,.66)*(.10+.55*nl*at)+pow(nh,40.)*.5*at+env*.12;
    else{L=vec3(.010,.011,.012)*(.4+1.6*nl*at)+pow(nh,70.)*.42*at+pow(nh,10.)*.020*at+env*(.045+.50*fre);}
    float sh2=i==0?shade(p,1):1.;L*=mix(.45,1.,sh2);
    vec3 c=pow(L/(1.+L*.22),vec3(1./2.2));
    float tl=dot(c,vec3(.3,.59,.11));float am=max(seg,i==1?all:0.);c=mix(c,vec3(.42,.95,.86)*(.42+.85*tl),.78*am);
    if(cov>=al||mt<tz){tc=mix(tc,c,cov);al=max(al,cov);tz=mix(tz,mt,step(.5,cov));}
  }
  col=mix(col,tc,al);
  float zz=al>.5?tz:z;vec3 dc=magma(1.-pow(clamp((zz-2.3)/(7.2-2.3),0.,1.),.85));col=mix(col,dc*(.82+.30*lum*(1.-al)+.18*al),dep);
  float vg=mix(1.,.42,smoothstep(270.,${RAD}.,rad));col*=mix(vg,1.,.75*max(dep,seg));
  o=vec4(col,edge);
}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const par = gl.getExtension("KHR_parallel_shader_compile"), prog = gl.createProgram(), vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  let loc = null, ready = false;
  const linked = () => new Promise((ok, no) => { const go = () => { if (par && !gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) return setTimeout(go, 40); gl.getProgramParameter(prog, gl.LINK_STATUS) ? ok() : no(new Error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog))); }; go(); });

  /* ---------- plates ---------- */
  const plates = {};
  const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const texture = (i, mip) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return t;
  };
  const load = name => plates[name] || (plates[name] = Promise.all([img(DIR + name + ".webp"), img(DIR + name + "-map.webp")]).then(([c, m]) => {
    const w = 500, h = 400, k = document.createElement("canvas"); k.width = w; k.height = h; const x = k.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = false; x.drawImage(m, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, at = u => 4 * (clamp(Math.floor(u[1] * h), 0, h - 1) * w + clamp(Math.floor(u[0] * w), 0, w - 1));
    const part = {}; for (let y = 0; y < h; y += 4) for (let q = 0; q < w; q += 4) { if (Math.hypot(q * 2 - 500, y * 2 - 400) > RAD - 60) continue; const id = Math.round(d[4 * (y * w + q)] / 25), s = part[id] || (part[id] = [0, 0, 0]); s[0] += q * 2; s[1] += y * 2; s[2]++; }
    const z = u => Z0 + (Z1 - Z0) * d[at(u) + 1] / 255;
    return { col: texture(c, true), map: texture(m, false), part, z, id: u => Math.round(d[at(u)] / 25), point: u => { const q = z(u); return [(u[0] * 2 - 1) * TX * q, (1 - u[1] * 2) * TY * q, q]; } };
  }));

  /* ---------- state ---------- */
  let phase = 3, mode = "all", cur = null, prev = null, mixB = 1, paused = false, seen = true, user = null, last = 0, clock = 0, kick = true, scale = 1, slow = 0, idle = 0;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const tools = [0, 1].map(i => ({ kind: i ? GRASPER : HOOK, pos: null, goal: null, gap: .18, U: [1, 0, 0], V: [0, 1, 0], W: [0, 0, 1] }));
  const fade = { seg: 0, dep: 0, all: 1 };
  let trail = [], trail2 = [];

  const along = t => { const p = PHASES[phase].path, n = p.length, k = Math.floor(t) % n, f = t - Math.floor(t), q = [-1, 0, 1, 2].map(i => p[(k + i + n) % n]);
    return [0, 1].map(j => .5 * (2 * q[1][j] + (q[2][j] - q[0][j]) * f + (2 * q[0][j] - 5 * q[1][j] + 4 * q[2][j] - q[3][j]) * f * f + (3 * q[1][j] - q[0][j] - 3 * q[2][j] + q[3][j]) * f * f * f)); };
  const uvOf = p => { const q = px(p); return [q[0] / W, q[1] / H]; };
  const frame = (t, i) => {
    t.U = norm(sub(t.pos, PIVOT[i])); const want = t.kind === HOOK ? [.30, -.80, .52] : [.05, 0, 1];
    t.W = norm(add(want, t.U, -dot(want, t.U))); t.V = cross(t.W, t.U);
  };
  const local = (t, x, y, z) => add(add(add(t.pos, t.U, x), t.V, y), t.W, z);

  function step(dt) {
    const P = PHASES[phase], T = tools[0], G = tools[1];
    const auto = !paused && !calm.matches; if (auto) clock += dt;
    let u = user || along(clock * .42);
    const e = [(u[0] - .5) * W, (u[1] - .5) * H], l = Math.hypot(...e), m = RAD - 42; if (l > m) u = [.5 + e[0] * m / l / W, .5 + e[1] * m / l / H];
    const goal = cur.point(u); goal[2] = Math.min(goal[2], 6.1); goal[0] = (u[0] * 2 - 1) * TX * goal[2]; goal[1] = (1 - u[1] * 2) * TY * goal[2];
    const lift = T.kind === HOOK ? [0, .12, -.10] : [0, 0, -.05]; const want = goal.map((v, i) => v + lift[i]);
    if (!T.pos) T.pos = want.slice(); const was = T.pos;
    const k = 1 - Math.exp(-dt * (user ? 11 : 6)); T.pos = T.pos.map((v, i) => v + (want[i] - v) * k);
    const s = cur.z(uvOf(T.pos)) - .06; if (T.pos[2] > s) T.pos = T.pos.map(v => v * s / T.pos[2]);
    const h = cur.point(P.hold), w = calm.matches ? 0 : 1; const hold = [h[0] + .05 * w * Math.sin(clock * .9), h[1] + .05 * w * Math.sin(clock * .7 + 1), h[2] - .03];
    if (!G.pos) G.pos = hold.slice(); const kg = 1 - Math.exp(-dt * 5); G.pos = G.pos.map((v, i) => v + (hold[i] - v) * kg);
    const r = px([h[0], h[1], h[2] - .03]), q = px(G.pos); G.off = [(q[0] - r[0]) / W, (q[1] - r[1]) / H];
    const contact = goal[2] - T.pos[2] < .3; T.near = contact; T.kindAim = T.kind === GRASPER ? (contact && user ? .10 : .20 + .10 * Math.sin(clock * 1.3)) : .10; T.gap += (T.kindAim - T.gap) * Math.min(1, dt * 7); G.gap = .13;
    frame(T, 0); frame(G, 1);
    if (dt > 0) { const at = T.kind === HOOK ? local(T, .01, 0, .17) : T.pos.slice(); const f = trail[0]; if (!f || Math.hypot(...sub(px(at).concat(0), px(f).concat(0))) > 13) { trail.unshift(at); trail.length = Math.min(trail.length, 15); }
      const g = trail2[0], b = G.pos.slice(); if (!g || Math.hypot(...sub(px(b).concat(0), px(g).concat(0))) > 5) { trail2.unshift(b); trail2.length = Math.min(trail2.length, 7); } }
    let moving = false; for (const n in fade) { const a = mode === { seg: "segmentation", dep: "depth", all: "all" }[n] ? 1 : 0; fade[n] += (a - fade[n]) * Math.min(1, dt * 9); if (Math.abs(a - fade[n]) < .01) fade[n] = a; else moving = true; }
    if (mixB < 1) { mixB = Math.min(1, mixB + dt * 2.4); moving = true; }
    return auto || moving || Math.hypot(...sub(T.pos, was)) > .0006;
  }

  /* ---------- annotations ---------- */
  const NS = "http://www.w3.org/2000/svg"; const pool = {}; let used = {};
  const el = (tag, cls, at) => { const l = pool[tag + cls] || (pool[tag + cls] = []), i = used[tag + cls] = (used[tag + cls] || 0) + 1; let e = l[i - 1]; if (!e) { e = document.createElementNS(NS, tag); e.setAttribute("class", cls); svg.appendChild(e); l.push(e); } e.style.display = ""; for (const k in at) e.setAttribute(k, at[k]); return e; };
  const tags = []; let nTag = 0;
  const tag = (text, x, y, below) => { let t = tags[nTag]; if (!t) { t = document.createElement("span"); t.className = "tag"; tagBox.appendChild(t); tags.push(t); } nTag++; t.style.display = ""; if (t.textContent !== text) { t.textContent = text; t.w = t.offsetWidth; t.h = t.offsetHeight; }
    const r = view.clientWidth / W, w = t.w / r, h = t.h / r, ty = clamp(below ? y : y - h, 6, H - h - 6); x = clamp(x, 0, W - w);
    t.style.transform = "translate(" + (x * r).toFixed(1) + "px," + (ty * r).toFixed(1) + "px)"; };
  const inside = p => Math.hypot(p[0] - 500, p[1] - 400) < RAD - 3;
  const R = t => t.kind === HOOK ? .13 : t.kind === CLIPPER ? .14 : t.kind === IRRIGATOR ? .09 : .124;
  function bounds(t) {
    const s = []; for (let x = -4; x <= -.55; x += .08) for (const a of [-1, 1]) for (const b of [-1, 1]) { s.push(local(t, x, a * R(t) * .8, b * R(t) * .8)); }
    if (t.kind === HOOK) s.push(local(t, .03, 0, .2), local(t, 0, .04, -.04), local(t, 0, -.04, -.04)); else if (t.kind === IRRIGATOR) for (const a of [-1, 1]) s.push(local(t, 0, a * .09, 0), local(t, 0, 0, a * .09)); else { const g = Math.sin(t.gap) * .43 + .05; s.push(local(t, 0, g, 0), local(t, 0, -g, 0)); }
    const q = s.filter(p => p[2] > .3).map(px).filter(inside); if (q.length < 2) return null; const x = q.map(p => p[0]), y = q.map(p => p[1]); return [Math.min(...x) - 5, Math.min(...y) - 5, Math.max(...x) + 5, Math.max(...y) + 5];
  }
  function joints(t) {
    const b = px(local(t, -.52, 0, 0)), s = px(local(t, -1.7, 0, 0)), bones = [], pts = [b]; const put = (p, q) => { bones.push([p, q]); if (inside(q)) pts.push(q); };
    if (inside(s)) put(b, s); else { let p = s; for (let x = -1.7; x < -.52; x += .06) { p = px(local(t, x, 0, 0)); if (inside(p)) break; } bones.push([b, p]); }
    if (t.kind === HOOK) { const c = px(t.pos), d = px(local(t, .01, 0, .17)); put(b, c); put(c, d); }
    else if (t.kind === IRRIGATOR) put(b, px(t.pos)); else { const g = Math.sin(t.gap) * .43 + .03; put(b, px(local(t, 0, g, 0))); put(b, px(local(t, 0, -g, 0))); }
    return { bones, pts };
  }
  const dots = (tr, r) => tr.forEach((p, i) => { const q = px(p); if (inside(q)) el("circle", "ann__dot", { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: (r * (1 - i / (tr.length + 4))).toFixed(1), opacity: (1 - i / (tr.length + 1)).toFixed(2) }); });
  const pose = t => { const j = joints(t); j.bones.forEach(([a, b]) => el("line", "ann__bone", { x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: b[0].toFixed(1), y2: b[1].toFixed(1) })); j.pts.forEach(p => el("circle", "ann__joint", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 7.5 })); return j; };
  const boxOf = t => { const b = bounds(t); if (b) el("rect", "ann__box", { x: b[0].toFixed(1), y: b[1].toFixed(1), width: (b[2] - b[0]).toFixed(1), height: (b[3] - b[1]).toFixed(1) }); return b; };
  function annotate() {
    used = {}; nTag = 0; const [T, G] = tools;
    if (mode === "detection") [T, G].forEach(t => { const b = boxOf(t); if (b) tag(TOOL[t.kind], b[0] - 1.5, b[1]); });
    if (mode === "tracking") { dots(trail, 8); dots(trail2, 6); [T, G].forEach((t, i) => { const p = px(t.pos); el("circle", "ann__joint", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 9 }); tag((i ? "Tool 2 " : "Tool 1 ") + TOOL[t.kind].toLowerCase(), p[0] + 18, p[1] - 14); }); }
    if (mode === "pose") [T, G].forEach(t => pose(t));
    if (mode === "segmentation") {
      const lab = { 1: "Liver", 2: "Gallbladder", 3: "Fat", 8: "Specimen bag", 9: "Liver bed" };
      for (const id in lab) { const s = cur.part[id]; if (s && s[2] > 90) tag(lab[id], s[0] / s[2] - 40, id === "1" ? 118 : id === "3" ? 765 : s[1] / s[2]); }
      [T, G].forEach(t => { const p = px(local(t, -1.05, 0, 0)); tag(TOOL[t.kind], p[0] - 30, p[1] - 6); });
    }
    if (mode === "all") {
      const b = boxOf(T); dots(trail.slice(1), 7); const j = pose(G);
      if (b) tag("Detection", b[0] - 1.5, b[1]);
      const f = trail[trail.length - 1]; if (f && trail.length > 6) { const q = px(f); tag("Tracking", q[0] - 140, q[1] + 8); }
      const s = cur.part[2] || cur.part[8] || cur.part[9]; if (s) tag("Anatomy", s[0] / s[2] - 20, s[1] / s[2] + 90);
      const g = px(local(G, -1.25, 0, 0)); tag("Segmentation", g[0] - 175, g[1] - 26); tag("Pose", j.pts[0][0] + 22, j.pts[0][1] + 34, true);
    }
    for (const k in pool) for (let i = used[k] || 0; i < pool[k].length; i++) pool[k][i].style.display = "none";
    for (let i = nTag; i < tags.length; i++) tags[i].style.display = "none";
  }

  /* ---------- the sentence below the picture ---------- */
  const say = $("#scopeAction"); let said = "", hold = 0;
  function describe(now) {
    if (now < hold) return; const T = tools[0], tip = T.kind === HOOK ? local(T, .01, 0, .17) : T.pos, u = uvOf(tip); let id = cur.id(u), part = PART[id]; const x = tip[0];
    if (id === 5 && x < -.62) part = "bile duct"; const near = cur.z(u) - tip[2] < .45;
    let v = { [HOOK]: "dissects", [GRASPER]: "grasps", [CLIPPER]: "approaches", [IRRIGATOR]: "rinses" }[T.kind];
    if (T.kind === CLIPPER && id === 7) { id = 5; part = u[1] > .68 ? "cystic duct" : "cystic artery"; }
    if (T.kind === CLIPPER && (id === 5 || id === 6) && part !== "bile duct") v = "clips";
    if (T.kind === HOOK && (id === 0 || id === 1 || id === 7 || id === 8)) v = "touches"; if (T.kind === HOOK && part === "bile duct") v = "is too close to";
    if (T.kind === HOOK && id === 9) { v = "frees the gallbladder from"; part = "liver"; }
    if (T.kind === GRASPER && (id === 0 || id === 1 || id === 7 || id === 9)) v = "touches"; if (!near) v = "moves above";
    const s = TOOL[T.kind] + " " + v + " the " + part; if (s !== said) { said = s; say.textContent = s; say.classList.toggle("warn", part === "bile duct"); hold = now + 450; }
  }

  /* ---------- drawing ---------- */
  function draw() {
    const w = Math.round(Math.min(1400, view.clientWidth * Math.min(2, devicePixelRatio || 1)) * scale), h = Math.round(w * H / W);
    if (canvas.width !== w) { canvas.width = w; canvas.height = h; } gl.viewport(0, 0, w, h); gl.useProgram(prog);
    const a = prev || cur; [[a.col, "colA"], [cur.col, "colB"], [a.map, "mapA"], [cur.map, "mapB"]].forEach(([t, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc[n], i); });
    gl.uniform1f(loc.mixB, mixB); gl.uniform1f(loc.time, calm.matches ? 0 : clock); gl.uniform1f(loc.seg, fade.seg); gl.uniform1f(loc.dep, fade.dep); gl.uniform1f(loc.all, fade.all); gl.uniform1f(loc.pix, W / w);
    const f = k => new Float32Array(tools.flatMap(t => t[k])); gl.uniform3fv(loc.tip, f("pos")); gl.uniform3fv(loc.U, f("U")); gl.uniform3fv(loc.V, f("V")); gl.uniform3fv(loc.Wd, f("W")); gl.uniform1iv(loc.kind, tools.map(t => t.kind)); gl.uniform1fv(loc.gap, tools.map(t => t.gap));
    gl.uniform2f(loc.pull, ...tools[1].off); gl.uniform1f(loc.press, tools[0].near ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function tick(now) {
    raf = 0; if (!ready || !seen || document.hidden) { last = 0; return; }
    const gone = last ? (now - last) / 1000 : 0, dt = Math.min(.05, gone); last = now;
    if (gone > .034) slow++; else slow = Math.max(0, slow - .5); if (slow > 24 && scale > .5 && !root.dataset.fixed) { scale *= .8; slow = 0; }
    const more = step(dt); draw(); annotate(); describe(now); if (more || kick) { kick = false; idle = 0; } else idle++;
    if (idle < 4) raf = requestAnimationFrame(tick); else last = 0;
  }
  let raf = 0; const wake = () => { idle = 0; if (!raf) raf = requestAnimationFrame(tick); };

  /* ---------- controls ---------- */
  const nameEl = $("#scopePhase"), steps = $$(".phase__bar button"), modes = $$(".scope__modes button"), stop = $("#scopePause"); let ticket = 0;
  function setPhase(i) {
    const mine = ++ticket; steps.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i))); nameEl.textContent = steps[i].getAttribute("aria-label");
    return load(PHASES[i].plate).then(p => { if (mine !== ticket) return; phase = i; clock = 0; if (cur && cur !== p) { prev = cur; mixB = 0; } cur = p; tools[0].kind = PHASES[i].tool; tools[0].gap = .15; trail = []; hold = 0; wake(); });
  }
  steps.forEach((b, i) => b.addEventListener("click", () => setPhase(i)));
  modes.forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; root.dataset.mode = mode; modes.forEach(x => x.setAttribute("aria-pressed", String(x === b))); wake(); }));
  stop.addEventListener("click", () => { paused = !paused; stop.textContent = paused ? "Play" : "Pause"; wake(); });
  let back = 0; const place = e => { const r = view.getBoundingClientRect(); user = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; clearTimeout(back); wake(); };
  const release = ms => { clearTimeout(back); back = setTimeout(() => { if (!calm.matches && !paused) user = null; wake(); }, ms); };
  view.addEventListener("pointermove", place); view.addEventListener("pointerdown", place); view.addEventListener("pointerleave", () => release(700)); view.addEventListener("pointercancel", () => release(700));
  view.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") release(2500); });
  view.addEventListener("keydown", e => { const d = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.03], ArrowDown: [0, .03] }[e.key]; if (!d || !cur) return; e.preventDefault(); const u = user || uvOf(tools[0].pos); user = [clamp(u[0] + d[0], .06, .94), clamp(u[1] + d[1], .06, .94)]; wake(); release(6000); });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) wake(); }).observe(view);
  document.addEventListener("visibilitychange", wake); addEventListener("resize", () => { tags.forEach(t => { t.w = t.offsetWidth; t.h = t.offsetHeight; }); wake(); }); if (calm.addEventListener) calm.addEventListener("change", wake);
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); ready = false; root.classList.remove("live"); });

  Promise.all([linked(), setPhase(phase)]).then(() => {
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    loc = {}; ["colA", "colB", "mapA", "mapB", "mixB", "time", "seg", "dep", "all", "pix", "tip", "U", "V", "Wd", "kind", "gap", "pull", "press"].forEach(n => { loc[n] = gl.getUniformLocation(prog, n); });
    ready = true; for (let i = 0; i < 90; i++) step(1 / 30); root.classList.add("live"); root.dataset.mode = mode; if (calm.matches) stop.hidden = true; wake();
    window.setTimeout(() => ["clipped", "intact"].forEach(n => load(n).catch(() => {})), 2500);
  }).catch(e => console.error("The interactive view could not start", e));
})();
