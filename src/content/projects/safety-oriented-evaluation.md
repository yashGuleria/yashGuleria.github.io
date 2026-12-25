---
title: Safety-oriented evaluation for air traffic control
theme: generative-ai
recent: true
order: 15
image: /img/safety-oriented-evaluation.png
wideImage: true
alt: "Three panels: controller and pilot communication processed by AI systems, a traditional evaluation that gives a high score despite a wrong callsign, and a risk-aware framework that raises a warning for the same error."
caption: "Conventional metrics compared with the risk-aware evaluation of the same instruction. Figure 1 from Chang et al., ITSC 2026 (arXiv:2605.11769)."
methods: [Large language models, Spoken language understanding, Risk scoring]
papers: [safety-oriented-evaluation]
---
Confusing one callsign with another barely changes a conventional score, yet the wrong aircraft may act on the instruction. Current language models were tested with a risk score that takes this into account.

Most models scored below 0.6 even on clean transcripts. Their errors were concentrated in high-impact details, while the type of action was recognised more reliably.
