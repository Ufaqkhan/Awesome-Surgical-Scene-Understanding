/* Page behaviour. Each part runs on its own, so a fault in one never blanks the others. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const D = window.SURVEY || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = u => 'href="' + esc(u) + '" target="_blank" rel="noopener"';
  const part = (name, fn) => { try { fn(); } catch (e) { console.error("Section failed", name, e); } };

  let openTable = null;

  part("theme", () => {
    const b = $("#theme"), root = document.documentElement;
    const dark = () => root.getAttribute("data-theme") === "dark";
    const label = () => b.setAttribute("aria-label", dark() ? "Switch to the light theme" : "Switch to the dark theme");
    label();
    b.addEventListener("click", () => {
      if (dark()) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
      try { localStorage.setItem("ssu-theme", dark() ? "dark" : "light"); } catch (e) {}
      label();
    });
  });

  part("references", () => {
    $$("[data-ref]").forEach(a => {
      const u = (D.refs || {})[a.dataset.ref];
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; } else a.replaceWith(a.textContent);
    });
  });

  part("taxonomy", () => {
    const leaf = m => {
      const body = "<span>" + esc(m.n) + "</span>" + (m.y ? " <small>" + esc(m.y) + "</small>" : "");
      if (m.q) return '<button type="button" class="leaf" data-q="' + esc(m.q) + '" title="Show in the catalogue">' + body + "</button>";
      const f = ' data-f="' + esc(m.f) + '" title="' + esc(m.t) + '"';
      return m.u ? '<a class="leaf"' + f + " " + link(m.u) + ">" + body + "</a>" : '<span class="leaf"' + f + ">" + body + "</span>";
    };
    $("#tree").innerHTML = '<div class="tree__root"><span>Surgical scene understanding</span></div><div>' + D.taxonomy.map(b =>
      '<section class="branch"><div class="branch__name"><h3>' + esc(b.name) + "</h3><p>" + esc(b.note) + '</p></div><div class="topics">' +
      b.topics.map(t => '<div class="topic"><div><h4>' + esc(t.t) + "</h4><p>" + esc(t.d) + '</p></div><div class="leaves">' + t.m.map(leaf).join("") + "</div></div>").join("") +
      "</div></section>").join("") + "</div>";

    const leaves = $$("#tree .leaf[data-f]"), note = $("#lensNote");
    const text = {
      F: n => "Red boxes mark " + n + " foundation models and methods built on them. Diffusion generators are not counted.",
      L: n => "Red boxes mark " + n + " entries that learn from weak, few or no labels.",
      "": () => "Every entry is shown with equal weight."
    };
    const set = k => {
      let n = 0;
      leaves.forEach(l => { const on = !!k && l.dataset.f.includes(k); l.classList.toggle("hit", on); if (on) n++; });
      $$(".lens button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lens === k)));
      note.textContent = text[k](n);
    };
    $$(".lens button").forEach(b => b.addEventListener("click", () => set(b.dataset.lens)));
    set("F");
    $("#tree").addEventListener("click", e => {
      const b = e.target.closest("[data-q]");
      if (b && openTable) { openTable("data", b.dataset.q); $("#catalogue").scrollIntoView(); }
    });
  });

  part("catalogue", () => {
    const cat = D.catalogue, tabs = $("#tabs"), q = $("#q"), panel = $("#panel"), more = $("#more"), LIMIT = matchMedia("(max-width: 760px)").matches ? 5 : 10;
    const notes = {
      data: "A blank cell means the survey does not state the value.",
      res: "Scores come from different datasets and metrics, so they are not a ranking."
    };
    let cur = cat[0], all = false;
    tabs.innerHTML = cat.map(t => '<button type="button" role="tab" id="tab-' + t.id + '" data-id="' + t.id + '" aria-controls="panel">' + esc(t.name) + "</button>").join("");
    const plain = r => r.map(c => typeof c === "object" ? [c.n, c.l, c.y, c.t].join(" ") : c).join(" ").toLowerCase();
    const first = c => (c.u ? "<a " + link(c.u) + ' title="' + esc(c.t) + '">' + esc(c.n) + "</a>" : esc(c.n)) + (c.l ? "<small>" + esc(c.l) + "</small>" : "");
    const draw = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = cur.rows.filter(r => { const s = plain(r); return words.every(w => s.includes(w)); });
      const shown = all ? hits : hits.slice(0, LIMIT);
      $$("button", tabs).forEach(b => { const on = b.dataset.id === cur.id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "tab-" + cur.id);
      panel.innerHTML = hits.length ? "<table><thead><tr>" + cur.cols.map(c => "<th scope=\"col\">" + esc(c) + "</th>").join("") + "</tr></thead><tbody>" +
        shown.map(r => "<tr>" + r.map((c, i) => '<td data-l="' + esc(cur.cols[i]) + '"' + (cur.cols[i] === "Main finding" ? ' class="long"' : cur.cols[i] === "Year" ? ' class="num"' : "") + ">" + (i ? esc(c) : first(c)) + "</td>").join("") + "</tr>").join("") + "</tbody></table>"
        : '<p class="none">Nothing in this group matches that filter. Try a shorter word or another group.</p>';
      $("#count").textContent = hits.length === cur.rows.length ? cur.rows.length + " entries" : hits.length + " of " + cur.rows.length + " entries";
      more.hidden = hits.length <= LIMIT;
      more.textContent = all ? "Show fewer" : "Show all " + hits.length;
      $("#tableNote").textContent = notes[cur.id] || "";
    };
    openTable = (id, word) => { cur = cat.find(t => t.id === id) || cat[0]; q.value = word || ""; all = false; draw(); };
    tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) openTable(b.dataset.id, q.value); });
    tabs.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!step) return;
      const i = (cat.indexOf(cur) + step + cat.length) % cat.length; openTable(cat[i].id, q.value); $("#tab-" + cat[i].id).focus();
    });
    q.addEventListener("input", () => { all = false; draw(); });
    more.addEventListener("click", () => { all = !all; draw(); if (!all) $("#catalogue").scrollIntoView(); });
    draw();
  });

  part("comparison", () => {
    const s = D.surveys;
    $("#matrix").innerHTML = '<table><thead><tr><th scope="col">Survey</th>' + s.cols.map(c => '<th scope="col"><span>' + esc(c) + "</span></th>").join("") + "</tr></thead><tbody>" +
      s.rows.map((r, i) => {
        const us = i === s.rows.length - 1;
        const name = us ? "This survey" : r.u ? "<a " + link(r.u) + ">" + esc(r.n) + "</a>" : esc(r.n);
        return "<tr" + (us ? ' class="us"' : "") + '><th scope="row">' + name + " " + esc(r.y) + "<small>" + esc(r.scope) + "</small></th>" +
          r.v.map(v => "<td><i" + (v ? "" : ' class="no"') + '></i><span class="sr">' + (v ? "Covered" : "Not covered") + "</span></td>").join("") + "</tr>";
      }).join("") + "</tbody></table>";
  });

  part("copy", () => {
    const b = $("#copy");
    b.addEventListener("click", async () => {
      const t = $("#bibtex").textContent;
      try { await navigator.clipboard.writeText(t); }
      catch (e) { const r = document.createRange(); r.selectNodeContents($("#bibtex")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); }
      b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy BibTeX"; }, 1800);
    });
  });

  part("zoom", () => {
    const d = $("#zoom"), img = $("img", d);
    $$(".fig__zoom").forEach(a => a.addEventListener("click", e => {
      if (!d.showModal || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); img.src = a.href; img.alt = $("img", a).alt; d.showModal();
    }));
    $("#zoomClose").addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
  });

  part("section links", () => {
    const links = $$(".nav__links a"), secs = links.map(a => $(a.getAttribute("href")));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach((a, i) => secs[i] === e.target ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    }), { rootMargin: "-30% 0px -65% 0px" });
    secs.concat($(".hero")).forEach(s => s && spy.observe(s));
  });
})();
