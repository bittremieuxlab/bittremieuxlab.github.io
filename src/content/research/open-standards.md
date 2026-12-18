---
name: 'Open and reproducible computational mass spectrometry'
description: >-
  We develop open-source software and community standards that enable researchers to process,
  exchange, interpret, and reuse mass spectrometry data. By addressing challenges in
  interoperability, data quality, and reproducibility, we contribute to a shared computational
  foundation for molecular discovery.
tags: ['proteomics', 'metabolomics']
selected_tools: ['spectrum-utils']
order: 50
---

Through the Human Proteome Organization's **Proteomics Standards Initiative (HUPO-PSI)**, we help develop shared formats and vocabularies with researchers, software developers, instrument manufacturers, and data repositories. These standards let measurements and results move between tools while preserving the information needed to interpret them.

## Sharing and reusing quality metrics

We help lead the **HUPO-PSI Quality Control Working Group** and contribute to the development of **mzQC**, a community-driven file format that gives quality metrics common definitions and a portable representation.

Keeping metrics alongside the data makes quality part of what researchers can analyze. A lab can track changes in instrument performance across runs and evaluate whether unusual results coincide with changes in data quality. Researchers reusing public data can compare quality across studies and decide which experiments are suitable for the question they want to ask.

<!-- selected_publications: bielow2024-mzqc-software-libraries bielow2026-mzqc -->

## Making molecular evidence traceable

The **Universal Spectrum Identifier (USI)** gives an individual spectrum a stable reference. A researcher can follow it from a reported result to the measurement in a public repository and inspect the evidence for an identification. **ProForma** gives software a common way to describe the peptidoform or proteoform represented by that identification, including the identity and location of modifications where known.

**mzSpecLib** and **mzPAF** carry this principle into spectral libraries. mzSpecLib describes the spectra and their associated metadata, while mzPAF specifies how individual fragment peaks are annotated. Together, they let researchers move libraries between tools while retaining the information needed to interpret their entries, compare search results, and build new reference resources.

<!-- selected_publications: deutsch2021-usi leduc2022-proforma-2 klein2024-mzspeclib-mzpaf -->

## Putting shared formats to work

Our Python package **spectrum_utils** connects these standards to everyday analysis. Researchers can retrieve a spectrum by USI, process it, annotate its fragments from a ProForma sequence, and visualize the result in the same workflow. That makes it possible to revisit the spectrum behind a reported identification and compare alternative interpretations using the same measurement.

<!-- selected_publications: bittremieux2020-spectrum-utils bittremieux2023-spectrum-utils -->
