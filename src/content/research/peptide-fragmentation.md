---
name: 'Decoding the language of peptide fragmentation'
description: 'We develop computational methods that learn the language of peptide fragmentation directly from mass spectrometry data. By moving beyond predefined peptide search spaces, post-translational modifications, and handcrafted scoring rules, our research enables the discovery of previously unidentified peptides and modifications.'
tags: ['proteomics']
selected_tools: ['casanovo', 'ann-solo']
order: 10
---

## Learning the language of peptide fragmentation

Every tandem mass spectrum encodes information about the molecular structure of a peptide. Deciphering this information, however, remains a fundamental challenge in computational proteomics. Conventional approaches rely on predefined protein sequence databases, expected post-translational modifications, and manually designed scoring functions, limiting what can be discovered.

Our research takes a different approach: learning the principles of peptide fragmentation directly from large-scale experimental data. By combining artificial intelligence with efficient computational algorithms, we develop methods that expand the scope of peptide identification, uncover unexpected modifications, and extract previously inaccessible information from proteomics experiments.

## Discovering peptides beyond reference databases

Inspired by advances in natural language processing, we co-developed **Casanovo**, the first transformer-based approach for _de novo_ peptide sequencing. Casanovo formulates peptide identification as a machine translation problem: much like translating between two languages, it translates a tandem mass spectrum into an amino acid sequence.

By learning from millions of experimental mass spectra, Casanovo achieves state-of-the-art peptide sequencing performance without requiring prior knowledge of the proteins present in a sample. Its learned understanding of peptide fragmentation can also be leveraged as a scoring function for conventional database searching.

This opens up particularly interesting opportunities in biological systems where reference databases are incomplete or inadequate. In immunopeptidomics, Casanovo enables the discovery of peptides presented to the immune system that escape conventional identification strategies. In metaproteomics, it enables the characterization of complex microbial communities without requiring comprehensive knowledge of their genomic composition. We have also applied Casanovo to explore the dark proteome, assigning peptide sequences to hundreds of thousands of previously unidentified human mass spectra.

Through continued methodological development, we have expanded Casanovo to accommodate different enzymatic digestion strategies and mass spectrometry platforms, including Orbitrap and timsTOF instruments. Casanovo is freely available as open-source software, complemented by a graphical user interface that makes deep learning-based peptide sequencing accessible without computational expertise.

<!-- selected_publications: Yilmaz2024 Straub2026 Dammann2026 -->

## Uncovering unexpected molecular modifications

Proteins exhibit enormous molecular diversity beyond their genetically encoded sequences. Post-translational modifications regulate protein activity, localization, stability, and interactions, yet their systematic characterization remains challenging because of the vast number of possible modifications.

To address this challenge, we developed **ANN-SoLo**, a spectral library search engine that uses approximate nearest-neighbor indexing to enable efficient open modification searching. By comparing modified peptide spectra against their unmodified counterparts, ANN-SoLo can detect unexpected modifications without explicitly specifying them in advance.

We subsequently integrated semisupervised machine learning to improve identification sensitivity and developed enhanced spectrum representations that better capture peptide fragmentation patterns. By integrating experimentally measured and computationally predicted spectral libraries, ANN-SoLo combines the strengths of spectral library searching and sequence database searching.

These methodological advances enable new biological discoveries from existing proteomics data. For example, by reanalyzing publicly available SARS-CoV-2–human protein interaction data using open modification searching, we more than doubled the number of identified mass spectra and uncovered previously unreported modification sites on viral proteins. These findings generated new hypotheses about how phosphorylation, ubiquitination, and S-nitrosylation may influence virus–host interactions during infection.

<!-- selected_publications: Bittremieux2018 Adams2022 Arab2023 -->
