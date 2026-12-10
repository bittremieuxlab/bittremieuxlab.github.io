---
name: 'Open and reproducible computational mass spectrometry'
description: 'We develop open-source software and community standards that enable researchers to process, exchange, interpret, and reuse mass spectrometry data. By addressing fundamental challenges in interoperability, data quality, and reproducibility, we contribute to a shared computational foundation for molecular discovery.'
tags: ['proteomics', 'metabolomics']
order: 50
---

## Data standards for mass spectrometry research

Scientific data become substantially more valuable when they can be exchanged and interpreted consistently across laboratories, software tools, and data repositories.

We actively contribute to the **Human Proteome Organization's Proteomics Standards Initiative (HUPO-PSI)**, an international community that develops open data formats, controlled vocabularies, and reporting guidelines for proteomics and related mass spectrometry-based disciplines.

Through collaborations with researchers, software developers, instrument manufacturers, and data repositories, we have contributed to several community standards addressing complementary aspects of mass spectrometry data representation:

- **Universal Spectrum Identifier (USI):** A standardized mechanism for uniquely referencing individual mass spectra in public data repositories, enabling researchers to directly access and independently inspect the experimental evidence underlying scientific findings.
- **ProForma 2.0:** A unified notation for representing peptidoforms and proteoforms, including their molecular modifications, facilitating consistent communication of protein and peptide diversity across computational tools.
- **mzSpecLib:** A standardized representation of spectral libraries that enables their exchange and reuse across different software tools and data resources.
- **mzPAF:** A standardized notation for describing fragment-ion annotations, enabling consistent interpretation and communication of the molecular information encoded in mass spectra.
- **mzPeak:** A community initiative to establish a scalable mass spectrometry data format that combines efficient numerical data storage with standardized metadata, supporting increasingly large and complex experimental datasets.

Together, these efforts establish a foundational data infrastructure for mass spectrometry, reducing barriers between software ecosystems and enabling more seamless integration of experimental data and computational results.

<!-- selected_publications: Deutsch2021 LeDuc2022 Klein2024 -->

## Making data quality a measurable and reusable property

Reliable biological discoveries require reliable experimental data. However, quality control information in mass spectrometry is frequently generated using heterogeneous software tools, reported inconsistently, or not systematically retained alongside experimental datasets.

Our lab leads the **HUPO-PSI Quality Control Working Group**, an international effort to establish shared standards and recommendations for quality control across mass spectrometry-based proteomics and metabolomics.

A central contribution of this working group is **mzQC**, an open data format for communicating, exchanging, and archiving mass spectrometry quality metrics. Complemented by standardized metric definitions and reference software implementations, mzQC provides a common framework for integrating quality information across experimental and computational workflows.

This makes it possible to systematically monitor instrument performance, compare data quality across experiments and laboratories, and incorporate quality information into computational analyses.

Importantly, standardized quality information also supports the reuse of publicly available mass spectrometry data, where researchers need to assess the suitability of experiments that were originally conducted for different scientific purposes.

<!-- selected_publications: Bielow2024 Bielow2026 -->
