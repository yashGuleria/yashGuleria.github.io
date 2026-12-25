---
title: Consequence-aware evaluation of language models
theme: generative-ai
recent: true
order: 10
image: /img/consequence-aware.png
wideImage: true
alt: "Overview in four parts: air traffic control communication with expert-weighted information, a two-task benchmark, the consequence-aware evaluation framework, and the main findings."
caption: "Overview of the consequence-aware evaluation framework. Figure 1 from Chang et al., EMNLP 2026 (CC BY 4.0)."
methods: [Large language models, Risk-aware fine-tuning, Benchmark design]
papers: [beyond-semantic-accuracy]
---
A model can score well on standard language metrics and still misread an altitude or confuse a callsign. The framework weighs each error by its operational consequences.

Eight models were evaluated on a benchmark grounded in aviation standards and feedback from 40 air traffic controllers in three countries. Standard scores gave a more favourable picture than the consequence-aware ones, and fine-tuning narrowed the gap without closing it.
