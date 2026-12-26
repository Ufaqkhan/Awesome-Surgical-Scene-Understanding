# Awesome Surgical Scene Understanding

Papers and datasets on AI for surgical video, arranged by the taxonomy of our survey.

**Surgical Scene Understanding in the Era of Foundation AI Models: A Comprehensive Review**<br>
Ufaq Khan, Umair Nawaz, Adnan Qayyum, Insha Baig, Mahmood Alam, Shazad Q. Ashraf, Yutong Xie, Muhammad Haris Khan, Muhammad Bilal, Junaid Qadir<br>
IEEE Access, volume 14, 2026

[Website](https://ufaqkhan.github.io/Awesome-Surgical-Scene-Understanding/) | [Paper](https://ieeexplore.ieee.org/document/11674139) | [arXiv](https://arxiv.org/abs/2502.14886) | [Cite](#citation)

[![Rendered gallbladder operation with the instruments detected, segmented and tracked](assets/img/share.jpg)](https://ufaqkhan.github.io/Awesome-Surgical-Scene-Understanding/)

The [website](https://ufaqkhan.github.io/Awesome-Surgical-Scene-Understanding/) has the same papers with an interactive taxonomy, searchable tables and reported results.

## Contents

- [Models](#models)
  - [Convolutional networks](#convolutional-networks)
  - [Vision transformers](#vision-transformers)
  - [Diffusion models](#diffusion-models)
  - [Vision foundation models](#vision-foundation-models)
  - [Language foundation models](#language-foundation-models)
  - [Medical image foundation models](#medical-image-foundation-models)
- [Tool recognition](#tool-recognition)
  - [Instrument segmentation](#instrument-segmentation)
  - [Promptable segmentation](#promptable-segmentation)
  - [Instrument detection](#instrument-detection)
  - [Instrument tracking](#instrument-tracking)
  - [Pose estimation](#pose-estimation)
  - [Complications and safety](#complications-and-safety)
- [Workflow analysis](#workflow-analysis)
  - [Phase recognition](#phase-recognition)
  - [Action triplets](#action-triplets)
  - [Gestures and tasks](#gestures-and-tasks)
  - [Tissue and organ segmentation](#tissue-and-organ-segmentation)
  - [Anatomical structures](#anatomical-structures)
  - [Multimodal assistants](#multimodal-assistants)
  - [Surgery type and duration](#surgery-type-and-duration)
- [Training and simulation](#training-and-simulation)
  - [Key frames and summaries](#key-frames-and-summaries)
  - [Video retrieval](#video-retrieval)
  - [Depth and 3D reconstruction](#depth-and-3d-reconstruction)
  - [Abnormality and tissue type](#abnormality-and-tissue-type)
  - [Video generation](#video-generation)
  - [Skill assessment](#skill-assessment)
  - [Surgical foundation models](#surgical-foundation-models)
  - [Visual question answering](#visual-question-answering)
- [Datasets](#datasets)
- [Earlier surveys](#earlier-surveys)
- [Contributing](#contributing)
- [Citation](#citation)
- [Credits](#credits)

## Models

The networks that surgical systems are built from.

### Convolutional networks

Extract visual features frame by frame.

- **EMCAD** (2024) [EMCAD: Efficient Multi-Scale Convolutional Attention Decoding for Medical Image Segmentation](https://doi.org/10.1109/cvpr52733.2024.01118)
- **RAPUNet** (2024) [MetaFormer and CNN Hybrid Model for Polyp Image Segmentation](https://doi.org/10.1109/access.2024.3461754)
- **DeepLabv3** (2017) [Rethinking Atrous Convolution for Semantic Image Segmentation](https://arxiv.org/abs/1706.05587)
- **U-Net** (2015) [U-Net: Convolutional Networks for Biomedical Image Segmentation](https://doi.org/10.1007/978-3-319-24574-4_28)

### Vision transformers

Relate distant parts of a frame by attention.

- **ViT** (2020) [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929)
- **DETR** (2020) [End-to-End Object Detection with Transformers](https://doi.org/10.1007/978-3-030-58452-8_13)

### Diffusion models

Create images by reversing noise.

- **MS-PCD** (2024) [See, Predict, Plan: Diffusion for Procedure Planning in Robotic Surgical Videos](https://doi.org/10.1007/978-3-031-72089-5_52)
- **DDPM** (2020) [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)

### Vision foundation models

Pre-trained at scale, adapted with prompts.

- **SAM 2** (2024) [SAM 2: Segment Anything in Images and Videos](https://arxiv.org/abs/2408.00714)
- **SAM** (2023) [Segment Anything](https://doi.org/10.1109/iccv51070.2023.00371)
- **CLIP** (2021) [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020)
- **DINO** (2021) [Emerging Properties in Self-Supervised Vision Transformers](https://doi.org/10.1109/iccv48922.2021.00951)

### Language foundation models

Read and write reports and clinical notes.

- **SurgicBERTa** (2024) [Surgicberta: a pre-trained language model for procedural surgical language](https://doi.org/10.1007/s41060-023-00433-5)
- **LLaMA** (2023) [LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971)
- **GPT-4** (2023) [GPT-4 Technical Report](https://arxiv.org/abs/2303.08774)
- **GPT-3** (2020) [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165)
- **BERT** (2019) [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805)

### Medical image foundation models

Pre-trained or adapted beyond surgical video.

- **SwinSAM** (2025) [SwinSAM: Fine-grained polyp segmentation in colonoscopy images via segment anything model integrated with a Swin Transformer decoder](https://doi.org/10.1016/j.bspc.2024.107055)
- **Polyp-SAM** (2024) [Polyp-SAM: transfer SAM for polyp segmentation](https://doi.org/10.1117/12.3006809)
- **USFM** (2024) [USFM: A universal ultrasound foundation model generalized to tasks and organs towards label efficient image analysis](https://doi.org/10.1016/j.media.2024.103202)
- **LVM-Med** (2024) [LVM-Med: Learning Large-Scale Self-Supervised Vision Models for Medical Imaging via Second-order Graph Matching](https://doi.org/10.52202/075280-1212)
- **VoCo** (2024) [VoCo: A Simple-Yet-Effective Volume Contrastive Learning Framework for 3D Medical Image Analysis](https://doi.org/10.1109/cvpr52733.2024.02158)
- **RudolfV** (2024) [RudolfV: A Foundation Model by Pathologists for Pathologists](https://arxiv.org/abs/2401.04079)
- **AFTerSAM** (2024) [AFTer-SAM: Adapting SAM with Axial Fusion Transformer for Medical Imaging Segmentation](https://doi.org/10.1109/wacv57701.2024.00779)
- **PUNETR** (2024) [Prompt tuning for parameter-efficient medical image segmentation](https://doi.org/10.1016/j.media.2023.103024)
- **MA-SAM** (2024) [MA-SAM: Modality-agnostic SAM adaptation for 3D medical image segmentation](https://doi.org/10.1016/j.media.2024.103310)
- **VisionFM** (2023) [VisionFM: a Multi-Modal Multi-Task Vision Foundation Model for Generalist Ophthalmic Artificial Intelligence](https://arxiv.org/abs/2310.04992)
- **Polyp SAM++** (2023) [Polyp-SAM++: Can A Text Guided SAM Perform Better for Polyp Segmentation?](https://doi.org/10.48550/arXiv.2308.06623)

## Tool recognition

Which instruments are in view, where they are and how they move.

### Instrument segmentation

Outlines each instrument pixel by pixel.

- **SegMatch** (2025) [SegMatch: semi-supervised surgical instrument segmentation](https://doi.org/10.1038/s41598-025-94568-z)
- **AMNCutter** (2025) [AMNCutter: Affinity-Attention-Guided Multi-View Normalized Cutter for Unsupervised Surgical Instrument Segmentation](https://doi.org/10.1109/wacv61041.2025.00445)
- **VISN** (2024) [Video-Instrument Synergistic Network for Referring Video Instrument Segmentation in Robotic Surgery](https://doi.org/10.1109/tmi.2024.3426953)
- **Peng et al.** (2024) [Reducing annotating load: Active learning with synthetic images in surgical instrument segmentation](https://doi.org/10.1016/j.media.2024.103246)
- **Min-max Similarity** (2023) [Min-Max Similarity: A Contrastive Semi-Supervised Deep Learning Network for Surgical Tools Segmentation](https://doi.org/10.1109/tmi.2023.3266137)
- **Baby et al.** (2023) [From Forks to Forceps: A New Framework for Instance Segmentation of Surgical Instruments](https://doi.org/10.1109/wacv56688.2023.00613)
- **AOMA** (2021) [Anchor-guided online meta adaptation for fast one-Shot instrument segmentation from robotic surgical videos](https://doi.org/10.1016/j.media.2021.102240)
- **Su et al.** (2021) [Local Style Preservation in Improved GAN-Driven Synthetic Image Generation for Endoscopic Tool Segmentation](https://doi.org/10.3390/s21155163)
- **Zhang et al.** (2021) [Surgical Tool Segmentation Using Generative Adversarial Networks With Unpaired Training Data](https://doi.org/10.1109/lra.2021.3092302)
- **ISINet** (2020) [ISINet: An Instance-Based Approach for Surgical Instrument Segmentation](https://doi.org/10.1007/978-3-030-59716-0_57)
- **BarNet** (2020) [BARNet: Bilinear Attention Network with Adaptive Receptive Fields for Surgical Instrument Segmentation](https://arxiv.org/abs/2001.07093)
- **LC-GAN** (2020) [LC-GAN: Image-to-image Translation Based on Generative Adversarial Network for Endoscopic Images](https://doi.org/10.1109/iros45743.2020.9341556)
- **Sahu et al.** (2020) [Endo-Sim2Real: Consistency Learning-Based Domain Adaptation for Instrument Segmentation](https://doi.org/10.1007/978-3-030-59716-0_75)
- **Colleoni et al.** (2020) [Synthetic and Real Inputs for Tool Segmentation in Robotic Surgery](https://doi.org/10.1007/978-3-030-59716-0_67)
- **Yu et al.** (2020) [A Holistically-Nested U-Net: Surgical Instrument Segmentation Based on Convolutional Neural Network](https://doi.org/10.1007/s10278-019-00277-1)
- **Pakhomov and Navab** (2020) [Searching for Efficient Architecture for Instrument Segmentation in Robotic Surgery](https://doi.org/10.1007/978-3-030-59716-0_62)
- **MF-TAPNet** (2019) [Incorporating Temporal Prior from Motion Flow for Instrument Segmentation in Minimally Invasive Surgery Video](https://doi.org/10.1007/978-3-030-32254-0_49)
- **EasyLabels** (2019) [EasyLabels: weak labels for scene segmentation in laparoscopic videos](https://doi.org/10.1007/s11548-019-02003-2)
- **Mohammed et al.** (2019) [StreoScenNet: surgical stereo robotic scene segmentation](https://doi.org/10.1117/12.2512518)
- **Islam et al.** (2019) [Real-Time Instrument Segmentation in Robotic Surgery Using Auxiliary Supervised Deep Adversarial Learning](https://doi.org/10.1109/lra.2019.2900854)
- **Lee et al.** (2019) [Weakly supervised segmentation for real‐time surgical tool tracking](https://doi.org/10.1049/htl.2019.0083)
- **Pakhomov et al.** (2019) [Deep Residual Learning for Instrument Segmentation in Robotic Surgery](https://doi.org/10.1007/978-3-030-32692-0_65)
- **Ross et al.** (2018) [Exploiting the potential of unlabeled endoscopic video data with self-supervised learning](https://doi.org/10.1007/s11548-018-1772-0)
- **Milletari et al.** (2018) [CFCM: Segmentation via Coarse to Fine Context Memory](https://doi.org/10.1007/978-3-030-00937-3_76)
- **Shvets et al.** (2018) [Automatic Instrument Segmentation in Robot-Assisted Surgery using Deep Learning](https://doi.org/10.1109/icmla.2018.00100)
- **ToolNet** (2017) [ToolNet: Holistically-nested real-time segmentation of robotic surgical tools](https://doi.org/10.1109/iros.2017.8206462)
- **García-Peraza-Herrera et al.** (2017) [Real-Time Segmentation of Non-rigid Surgical Tools Based on Deep Learning and Tracking](https://doi.org/10.1007/978-3-319-54057-3_8)
- **Attia et al.** (2017) [Surgical tool segmentation using a hybrid deep CNN-RNN auto encoder-decoder](https://doi.org/10.1109/smc.2017.8123151)

### Promptable segmentation

Adapts SAM with prompts or a single example.

- **SurgicalSAM** (2024) [SurgicalSAM: Efficient Class Promptable Surgical Instrument Segmentation](https://doi.org/10.1609/aaai.v38i7.28514)
- **Surgical-DeSAM** (2024) [Surgical-DeSAM: decoupling SAM for instrument segmentation in robotic surgery](https://doi.org/10.1007/s11548-024-03163-6)
- **AdaptiveSAM** (2024) [AdaptiveSAM: Towards Efficient Tuning of SAM for Surgical Scene Segmentation](https://doi.org/10.1007/978-3-031-66958-3_14)
- **CycleSAM** (2024) [CycleSAM: One-Shot Surgical Scene Segmentation using Cycle-Consistent Feature Matching to Prompt SAM](https://arxiv.org/abs/2407.06795)
- **Surgical SAM 2** (2024) [Surgical SAM 2: Real-time Segment Anything in Surgical Video by Efficient Frame Pruning](https://arxiv.org/abs/2408.07931)
- **SP-SAM** (2024) [SurgicalPart-SAM: Part-to-Whole Collaborative Prompting for Surgical Instrument Segmentation](https://arxiv.org/abs/2312.14481)
- **ASI-Seg** (2024) [ASI-Seg: Audio-Driven Surgical Instrument Segmentation with Surgeon Intention Understanding](https://arxiv.org/abs/2407.19435)

### Instrument detection

Finds which tools are present and where.

- **Teevno et al.** (2023) [A semi-supervised Teacher-Student framework for surgical tool detection and localization](https://doi.org/10.1080/21681163.2022.2150688)
- **Namazi et al.** (2022) [A contextual detector of surgical tools in laparoscopic videos using deep learning](https://doi.org/10.1007/s00464-021-08336-x)
- **LapFormer** (2021) [LapFormer: surgical tool detection in laparoscopic surgical video using transformer architecture](https://doi.org/10.1080/21681163.2020.1835550)
- **Alshirbaji et al.** (2021) [A deep learning spatial-temporal framework for detecting surgical tools in laparoscopic videos](https://doi.org/10.1016/j.bspc.2021.102801)
- **Yoon et al.** (2020) [Semi-supervised Learning for Instrument Detection with a Class Imbalanced Dataset](https://doi.org/10.1007/978-3-030-61166-8_28)
- **Liu et al.** (2020) [An Anchor-Free Convolutional Neural Network for Real-Time Surgical Tool Detection in Robot-Assisted Surgery](https://doi.org/10.1109/access.2020.2989807)
- **Colleoni et al.** (2019) [Deep Learning Based Robotic Tool Detection and Articulation Estimation With Spatio-Temporal Layers](https://doi.org/10.1109/lra.2019.2917163)
- **Wang et al.** (2019) [Graph Convolutional Nets for Tool Presence Detection in Surgical Videos](https://doi.org/10.1007/978-3-030-20351-1_36)
- **Vardazaryan et al.** (2018) [Weakly-Supervised Learning for Tool Localization in Laparoscopic Videos](https://doi.org/10.1007/978-3-030-01364-6_19)
- **AGNet** (2017) [AGNet: Attention-Guided Network for Surgical Tool Presence Detection](https://doi.org/10.1007/978-3-319-67558-9_22)
- **Mishra et al.** (2017) [Learning Latent Temporal Connectionism of Deep Residual Visual Abstractions for Identifying Surgical Tools in Laparoscopy Procedures](https://doi.org/10.1109/cvprw.2017.277)
- **Sarikaya et al.** (2017) [Detection and Localization of Robotic Tools in Robot-Assisted Surgery Videos Using Deep Neural Networks for Region Proposal and Detection](https://doi.org/10.1109/tmi.2017.2665671)
- **EndoNet** (2016) [EndoNet: A Deep Architecture for Recognition Tasks on Laparoscopic Videos](https://doi.org/10.1109/tmi.2016.2593957)

### Instrument tracking

Follows each tool as it moves or is hidden.

- **SurgiTrack** (2025) [SurgiTrack: Fine-grained multi-class multi-tool tracking in surgical videos](https://doi.org/10.1016/j.media.2024.103438)
- **Iovene et al.** (2024) [Hybrid Tracking Module for Real-Time Tool Tracking for an Autonomous Exoscope](https://doi.org/10.1109/lra.2024.3400124)
- **ST-MTL** (2021) [ST-MTL: Spatio-Temporal multitask learning model to predict scanpath while tracking instruments in robotic surgery](https://doi.org/10.1016/j.media.2020.101837)
- **Nwoye et al.** (2019) [Weakly supervised convolutional LSTM approach for tool tracking in laparoscopic videos](https://doi.org/10.1007/s11548-019-01958-6)
- **Zhao et al.** (2019) [Real-time tracking of surgical instruments based on spatio-temporal context and deep learning](https://doi.org/10.1080/24699322.2018.1560097)
- **Lejeune et al.** (2018) [Iterative multi-path tracking for video and volume segmentation with sparse point supervision](https://doi.org/10.1016/j.media.2018.08.007)
- **Zhang et al.** (2017) [Real-time surgical tool tracking and pose estimation using a hybrid cylindrical marker](https://doi.org/10.1007/s11548-017-1558-9)

### Pose estimation

Recovers the joints and orientation of tools.

- **Hasan et al.** (2021) [Detection, segmentation, and 3D pose estimation of surgical tools using convolutional neural networks and algebraic geometry](https://doi.org/10.1016/j.media.2021.101994)
- **Du et al.** (2018) [Articulated Multi-Instrument 2-D Pose Estimation Using Fully Convolutional Networks](https://doi.org/10.1109/tmi.2017.2787672)
- **Laina et al.** (2017) [Concurrent Segmentation and Localization for Tracking of Surgical Instruments](https://doi.org/10.1007/978-3-319-66185-8_75)
- **Kurmann et al.** (2017) [Simultaneous Recognition and Pose Estimation of Instruments in Minimally Invasive Surgery](https://doi.org/10.1007/978-3-319-66185-8_57)
- **Allan et al.** (2015) [Image Based Surgical Instrument Pose Estimation with Multi-class Labelling and Optical Flow](https://doi.org/10.1007/978-3-319-24553-9_41)

### Complications and safety

Flags bleeding and the risk of complications.

- **Marullo et al.** (2023) [A Multi-Task Convolutional Neural Network for Semantic Segmentation and Event Detection in Laparoscopic Surgery](https://doi.org/10.3390/jpm13030413)
- **Ruan et al.** (2022) [Real-time risk prediction of colorectal surgery-related post-surgical complications using GRU-D model](https://doi.org/10.1016/j.jbi.2022.104202)

## Workflow analysis

Which step of the operation this is and what is being done.

### Phase recognition

Splits a procedure into its clinical phases.

- **LoViT** (2025) [LoViT: Long Video Transformer for surgical phase recognition](https://doi.org/10.1016/j.media.2024.103366)
- **SemiVT-Surge** (2025) [SemiVT-Surge: Semi-Supervised Video Transformer for Surgical Phase Recognition](https://arxiv.org/abs/2506.01471)
- **MoSFormer** (2025) [MoSFormer: Augmenting Temporal Context with Memory of Surgery for Surgical Phase Recognition](https://arxiv.org/abs/2503.00695)
- **HecVL** (2024) [HecVL: Hierarchical Video-Language Pretraining for Zero-Shot Surgical Phase Recognition](https://doi.org/10.1007/978-3-031-72089-5_29)
- **Ding et al.** (2022) [Free Lunch for Surgical Video Understanding by Distilling Self-supervisions](https://doi.org/10.1007/978-3-031-16449-1_35)
- **TeCNO** (2020) [TeCNO: Surgical Phase Recognition with Multi-stage Temporal Convolutional Networks](https://doi.org/10.1007/978-3-030-59716-0_33)
- **Jin et al.** (2020) [Multi-task recurrent convolutional network with correlation loss for surgical video analysis](https://doi.org/10.1016/j.media.2019.101572)
- **Namazi et al.** (2019) [Attention-Based Surgical Phase Boundaries Detection in Laparoscopic Videos](https://doi.org/10.1109/csci49370.2019.00109)
- **EndoNet** (2016) [EndoNet: A Deep Architecture for Recognition Tasks on Laparoscopic Videos](https://doi.org/10.1109/tmi.2016.2593957)

### Action triplets

Describes actions as tool, verb and target.

- **TriQuery** (2025) [TriQuery: A Query-Based Model for Surgical Triplet Recognition](https://doi.org/10.3390/s25175306)
- **Pei et al.** (2025) [Instrument-Tissue-Guided Surgical Action Triplet Detection via Textual-Temporal Trail Exploration](https://doi.org/10.1109/tmi.2025.3590457)
- **Nwoye et al.** (2020) [Recognition of Instrument-Tissue Interactions in Endoscopic Videos via Action Triplets](https://doi.org/10.1007/978-3-030-59716-0_35)

### Gestures and tasks

Recognizes fine actions and critical events.

- **Mascagni et al.** (2021) [A Computer Vision Platform to Automatically Locate Critical Events in Surgical Videos: Documenting Safety in Laparoscopic Cholecystectomy](https://doi.org/10.1097/sla.0000000000004736)
- **Qin et al.** (2020) [Temporal Segmentation of Surgical Sub-tasks through Deep Learning with Multiple Data Sources](https://doi.org/10.1109/icra40945.2020.9196560)
- **Zhao et al.** (2018) [A Fast Unsupervised Approach for Multi-Modality Surgical Trajectory Segmentation](https://doi.org/10.1109/access.2018.2872635)
- **Petscharnig et al.** (2018) [Early and Late Fusion of Temporal Information for Classification of Surgical Actions in Laparoscopic Gynecology](https://doi.org/10.1109/cbms.2018.00071)

### Tissue and organ segmentation

Separates organs and tissue for guidance.

- **Park et al.** (2024) [Deep Learning Model for Real‑time Semantic Segmentation During Intraoperative Robotic Prostatectomy](https://doi.org/10.1016/j.euros.2024.02.005)
- **Grammatikopoulou et al.** (2024) [A spatio-temporal network for video semantic segmentation in surgical videos](https://doi.org/10.1007/s11548-023-02971-6)
- **Attention U-Net** (2018) [Attention U-Net: Learning Where to Look for the Pancreas](https://arxiv.org/abs/1804.03999)
- **V-Net** (2016) [V-Net: Fully Convolutional Neural Networks for Volumetric Medical Image Segmentation](https://arxiv.org/abs/1606.04797)
- **FCN** (2015) [Fully convolutional networks for semantic segmentation](https://doi.org/10.1109/cvpr.2015.7298965)

### Anatomical structures

Locates structures a surgeon must protect.

- **PitSurgRT** (2024) [PitSurgRT: real-time localization of critical anatomical structures in endoscopic pituitary surgery](https://doi.org/10.1007/s11548-024-03094-2)
- **Oh et al.** (2024) [Real-time segmentation of biliary structure in pure laparoscopic donor hepatectomy](https://doi.org/10.1038/s41598-024-73434-4)
- **Kolbinger et al.** (2024) [Strategies to Improve Real-World Applicability of Laparoscopic Anatomy Segmentation Models](https://doi.org/10.1109/cvprw63382.2024.00233)
- **Kolbinger et al.** (2023) [Anatomy segmentation in laparoscopic surgery: comparison of machine learning and human expertise – an experimental study](https://doi.org/10.1097/js9.0000000000000595)

### Multimodal assistants

Combine video with language for the team.

- **LLaVA-Surg** (2024) [LLaVA-Surg: Towards Multimodal Surgical Assistant via Structured Surgical Video Learning](https://arxiv.org/abs/2408.07981)
- **Surgical-LLaVA** (2024) [Surgical-LLaVA: Toward Surgical Scenario Understanding via Large Language and Vision Models](https://arxiv.org/abs/2410.09750)
- **LlamaCare** (2024) [LlamaCare: A Large Medical Language Model for Enhancing Healthcare Knowledge Sharing](https://arxiv.org/abs/2406.02350)

### Surgery type and duration

Predicts the kind of operation and the time left.

- **Kannan et al.** (2019) [Future-State Predicting LSTM for Early Surgery Type Recognition](https://doi.org/10.1109/tmi.2019.2931158)
- **Aksamentov et al.** (2017) [Deep Neural Networks Predict Remaining Surgery Duration from Cholecystectomy Videos](https://doi.org/10.1007/978-3-319-66185-8_66)

## Training and simulation

How surgeons learn from video, and how systems explain it.

### Key frames and summaries

Condense hours of video into key moments.

- **King et al.** (2023) [Automatic summarization of endoscopic skull base surgical videos through object detection and hidden Markov modeling](https://doi.org/10.1016/j.compmedimag.2023.102248)
- **VideoSum** (2023) [VideoSum: A Python Library for Surgical Video Summarization](https://arxiv.org/abs/2303.10173)
- **Ma et al.** (2020) [Keyframe Extraction From Laparoscopic Videos via Diverse and Weighted Dictionary Selection](https://doi.org/10.1109/jbhi.2020.3019198)

### Video retrieval

Finds comparable moments in a video library.

- **Surch** (2023) [Surch: Enabling Structural Search and Comparison for Surgical Videos](https://doi.org/10.1145/3544548.3580772)
- **Wang et al.** (2022) [Unsupervised feature disentanglement for video retrieval in minimally invasive surgery](https://doi.org/10.1016/j.media.2021.102296)

### Depth and 3D reconstruction

Rebuilds the operative field from flat video.

- **WS-SfMLearner** (2024) [WS-SfMLearner: self-supervised monocular depth and ego-motion estimation on surgical videos with unknown camera parameters](https://doi.org/10.1117/12.3008390)
- **Surgical-DINO** (2024) [Surgical-DINO: adapter learning of foundation models for depth estimation in endoscopic surgery](https://doi.org/10.1007/s11548-024-03083-5)

### Abnormality and tissue type

Separates healthy tissue from disease.

- **Cekic et al.** (2024) [Deep Learning-Assisted Segmentation and Classification of Brain Tumor Types on Magnetic Resonance and Surgical Microscope Images](https://doi.org/10.1016/j.wneu.2023.11.073)
- **Ghatwary et al.** (2020) [Learning Spatiotemporal Features for Esophageal Abnormality Detection From Endoscopic Videos](https://doi.org/10.1109/jbhi.2020.2995193)

### Video generation

Synthesizes procedures for teaching.

- **HieraSurg** (2025) [HieraSurg: Hierarchy-Aware Diffusion Model for Surgical Video Generation](https://arxiv.org/abs/2506.21287)
- **SurGen** (2024) [SurGen: Text-Guided Diffusion Model for Surgical Video Generation](https://arxiv.org/abs/2408.14028)
- **SurgSora** (2024) [SurgSora: Decoupled RGBD-Flow Diffusion Model for Controllable Surgical Video Generation](https://arxiv.org/abs/2412.14018)

### Skill assessment

Scores technique from motion and video.

- **Contrastive Regression Transformer** (2023) [Keep Your Eye on the Best: Contrastive Regression Transformer for Skill Assessment in Robotic Surgery](https://doi.org/10.1109/lra.2023.3242466)
- **Wang et al.** (2020) [Towards Accurate and Interpretable Surgical Skill Assessment: A Video-Based Method Incorporating Recognized Surgical Gestures and Skill Levels](https://doi.org/10.1007/978-3-030-59716-0_64)
- **JIGSAWS** (2014) [JHU-ISI Gesture and Skill Assessment Working Set (JIGSAWS): A Surgical Activity Dataset for Human Motion Modeling](https://cirl.lcsr.jhu.edu/research/hmm/datasets/jigsaws_release/)

### Surgical foundation models

Pre-trained on surgical or endoscopic video.

- **SurgVLP** (2025) [Learning multi-modal representations by watching hundreds of surgical video lectures](https://doi.org/10.1016/j.media.2025.103644)
- **GSViT** (2024) [General surgery vision transformer: A video pre-trained foundation model for general surgery](https://arxiv.org/abs/2403.05949)
- **SURGIVID** (2024) [SURGIVID: Annotation-Efficient Surgical Video Object Discovery](https://arxiv.org/abs/2409.07801)
- **Endo-FM** (2023) [Foundation Model for Endoscopy Video Analysis via Large-Scale Self-supervised Pre-train](https://doi.org/10.1007/978-3-031-43996-4_10)

### Visual question answering

Answers questions about what is on screen.

- **Surgical-VQLA++** (2025) [Surgical-VQLA++: Adversarial contrastive learning for calibrated robust visual question-localized answering in robotic surgery](https://doi.org/10.1016/j.inffus.2024.102602)
- **SurgVLM** (2025) [SurgVLM: A Large Vision-Language Model and Systematic Evaluation Benchmark for Surgical Intelligence](https://arxiv.org/abs/2506.02555)
- **SurgXBench** (2025) [SurgXBench: Explainable Vision-Language Model Benchmark for Surgery](https://arxiv.org/abs/2505.10764)
- **Mayer et al.** (2025) [Challenging Vision-Language Models with Surgical Data: A New Dataset and Broad Benchmarking Study](https://arxiv.org/abs/2506.06232)
- **SSG-VQA-Net** (2024) [Advancing surgical VQA with scene graph knowledge](https://doi.org/10.1007/s11548-024-03141-y)
- **GP-VLS** (2024) [GP-VLS: A general-purpose vision language model for surgery](https://arxiv.org/abs/2407.19305)
- **Surgical-LVLM** (2024) [Surgical-LVLM: Learning to Adapt Large Vision-Language Model for Grounded Visual Question Answering in Robotic Surgery](https://arxiv.org/abs/2405.10948)
- **SurgicalGPT** (2023) [SurgicalGPT: End-to-End Language-Vision GPT for Visual Question Answering in Surgery](https://doi.org/10.1007/978-3-031-43996-4_27)
- **CAT-ViL** (2023) [CAT-ViL: Co-attention Gated Vision-Language Embedding for Visual Question Localized-Answering in Robotic Surgery](https://doi.org/10.1007/978-3-031-43996-4_38)
- **Surgical-VQLA** (2023) [Surgical-VQLA:Transformer with Gated Vision-Language Embedding for Visual Question Localized-Answering in Robotic Surgery](https://doi.org/10.1109/icra48891.2023.10160403)
- **Surgical-VQA** (2022) [Surgical-VQA: Visual Question Answering in Surgical Scenes Using Transformer](https://doi.org/10.1007/978-3-031-16449-1_4)

## Datasets

| Dataset | Year | Size | Surgery | Labels | Used for | Access |
|---|---|---|---|---|---|---|
| Kvasir-Instrument | 2021 | 590 endoscopic frames | Gastrointestinal endoscopy | Binary masks, bounding boxes | Tool segmentation | Public |
| RoboTool | 2021 | 514 video frames, 14,720 synthetic images | Various | Binary labels, segmentation masks | Synthetic dataset creation | Public |
| I2I Translation | 2021 | 200,000 images | Laparoscopic surgery | Style transformation masks | Image style translation |  |
| SCARED | 2021 | 9 datasets | Porcine | Depth | Depth estimation | Public |
| CaDTD | 2021 | 50 videos | Cataract surgery | Bounding box | Detection | Private |
| dVPN | 2021 | 48,702 images | Nephrectomy | Tool presence, action, skill, phase | Detection, action recognition |  |
| EndoVis 21 | 2021 | 33 videos | Cholecystectomy | Tool presence, action, skill, phase | Detection, phase, action recognition | Public |
| AutoLaparo | 2021 | 21 videos | Laparoscopic hysterectomies | Annotated for uterus and instruments | Workflow recognition, motion prediction, anatomy segmentation | Public |
| ART-Net | 2021 | 29 procedures | Laparoscopic hysterectomies | Binary segmentation, tool presence | Instrument segmentation, geometry annotation | Public |
| LapSig300 | 2020 | 300 videos | Colorectal surgery | Pixel-wise mask | Segmentation, parts, action recognition | Private |
| Sinus Surgery-L | 2020 | 3 videos | Sinus-live | Pixel-wise mask | Segmentation, phase, action recognition | Public |
| Sinus Surgery-C | 2020 | 10 videos | Sinus-Cadaver | Pixel-wise mask | Segmentation (binary) | Public |
| UCL dVRK | 2020 | 20 videos + Kinematic Data | Ex-vivo | Camera parameters | Segmentation (binary) | Public |
| HeiSurF | 2020 | 24 videos, 9 test surgeries | Laparoscopic gallbladder resections | Segmentation masks, instrument classes | Full scene segmentation, workflow analysis | Public |
| SCARED (2019) | 2019 | 27 videos | Porcine | Depth + mask | Depth estimation |  |
| Cata7 | 2019 | 7 videos | Cataract surgery | Pixel-wise mask | Segmentation, 3D reconstruction | Private |
| UCL | 2019 | 16,016 synthetic images | Sigmoid resection, colonoscopy | Depth map | Depth estimation |  |
| ROBUST-MIS19 | 2019 | 30 videos | Proctocolectomy, rectal | Instances | Segmentation (binary, parts) | Public |
| m2cai16-tool locations | 2018 | 16 videos | Cholecystectomy | Bounding box | Detection | Public |
| LapGyn4 | 2018 | 55,000 images | Gynecologic surgery | No annotation | Multiple | Public |
| EndoVis 18 | 2018 | 14 videos | Nephrectomy | Pixel-wise mask | Scene segmentation | Public |
| Hamlyn | 2017 | 2 phantoms | Cardiac | Depth map | Tracking | Public |
| ATLAS Dione | 2017 | 8 videos | In-vitro experiments | Bounding box | Detection, activity | Public |
| EndoVis 17 | 2017 | 10 videos | Porcine | Pixel-wise | Segmentation, binary, parts | Public |
| Cholec80 | 2016 | 80 videos | Cholecystectomy | Bounding box | Detection, activity, skills | Public |
| M2CAI16-tool | 2016 | 16 videos | Cholecystectomy | Tool presence | Detection, phase | Public |
| FetalFlexTool | 2015 | 21 videos | Fetal surgery | Bounding box | Detection | Public |
| NeuroSurgicalTools | 2015 | 2,476 images | Neurosurgery | Bounding box | Detection | Public |
| EndoVis 15 | 2015 | 9,000 images | Colorectal surgery | Pixel-wise, 2D pose | Segmentation, tracking | Public |

Dataset papers

- **ProstaTD** (2025) [ProstaTD: A Large-scale Multi-source Dataset for Structured Surgical Triplet Detection](https://arxiv.org/abs/2506.01130)
- **HeiChole** (2023) [Comparative validation of machine learning algorithms for surgical workflow and skill analysis with the HeiChole benchmark](https://doi.org/10.1016/j.media.2023.102770)

## Earlier surveys

- **Rueckert et al.** (2024) [Methods and datasets for segmentation of minimally invasive surgical instruments in endoscopic images and videos: A review of the state of the art](https://doi.org/10.1016/j.compbiomed.2024.107929)
- **Zhang et al.** (2024) [Segment anything model for medical image segmentation: Current applications and future directions](https://doi.org/10.1016/j.compbiomed.2024.108238)
- **Azad et al.** (2024) [Medical Image Segmentation Review: The Success of U-Net](https://doi.org/10.1109/tpami.2024.3435571)
- **Schmidt et al.** (2024) [Tracking and mapping in medical computer vision: A review](https://doi.org/10.1016/j.media.2024.103131)
- **Upadhyay et al.** (2024) [Advances in Deep Learning Models for Resolving Medical Image Segmentation Data Scarcity Problem: A Topical Review](https://doi.org/10.1007/s11831-023-10028-9)
- **Li et al.** (2024) [Deep learning for surgical workflow analysis: a survey of progresses, limitations, and trends](https://doi.org/10.1007/s10462-024-10929-6)
- **Morris et al.** (2023) [Deep Learning Applications in Surgery: Current Uses and Future Directions](https://doi.org/10.1177/00031348221101490)
- **Rivas-Blanco et al.** (2021) [A Review on Deep Learning in Minimally Invasive Surgery](https://doi.org/10.1109/access.2021.3068852)
- **Fu et al.** (2021) [The Future of Endoscopic Navigation: A Review of Advanced Endoscopic Vision Technology](https://doi.org/10.1109/access.2021.3065104)
- **Garrow et al.** (2021) [Machine Learning for Surgical Phase Recognition: A Systematic Review](https://doi.org/10.1097/sla.0000000000004425)
- **Zhou et al.** (2020) [Application of artificial intelligence in surgery](https://doi.org/10.1007/s11684-020-0770-0)

## Contributing

To suggest a paper, open an issue or a pull request with its title, link and topic.

## Citation

```bibtex
@article{khan2026surgical,
  title   = {Surgical Scene Understanding in the Era of Foundation {AI} Models: A Comprehensive Review},
  author  = {Khan, Ufaq and Nawaz, Umair and Qayyum, Adnan and Baig, Insha and Alam, Mahmood and
             Ashraf, Shazad Q. and Xie, Yutong and Khan, Muhammad Haris and Bilal, Muhammad and Qadir, Junaid},
  journal = {IEEE Access},
  volume  = {14},
  pages   = {137034--137089},
  year    = {2026},
  doi     = {10.1109/ACCESS.2026.3729436}
}
```

## Credits

The survey is published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The fonts of the website are under the SIL Open Font License. Images from other papers belong to their authors.

| Image | Source | License |
|---|---|---|
| Surgical frames `frame-*.webp` | [Cerón et al., 2022](https://doi.org/10.1016/j.media.2022.102569) | CC BY 4.0 |
| `sam-desam.webp` | [Surgical-DeSAM](https://doi.org/10.1007/s11548-024-03163-6) | CC BY 4.0 |
| `sam-adaptive.webp` | [AdaptiveSAM](https://arxiv.org/abs/2308.03726) | CC BY 4.0 |
| `sam-cycle.webp` | [CycleSAM](https://arxiv.org/abs/2407.06795) | CC BY 4.0 |
| `surgical-sam-2.webp` | Drawn for this page after [Surgical SAM 2](https://arxiv.org/abs/2408.07931) | Own drawing |
