---
name: 'Repository-scale molecular discovery'
description: >-
  Public mass spectrometry repositories contain a wealth of unexplored biological and chemical
  information. We develop scalable algorithms that learn relationships among spectra and use them
  to connect observations across experiments. Analyzing these collections together reveals
  molecular diversity and biological relationships that are difficult to see in individual datasets.
tags: ['proteomics', 'metabolomics']
selected_tools: ['gleams', 'falcon', 'suspect-library', 'treems2']
order: 30
---

A signal left unassigned in one study may correspond to a molecule identified in another. When an unassigned spectrum recurs across independent experiments, it becomes a candidate for follow-up. At the sample level, shared spectra can reveal similarities in molecular composition before we know the identities of the molecules involved.

Finding these patterns means distinguishing molecular similarities from variation introduced by instruments and experimental conditions. Comparing every pair of spectra also becomes impractical as repositories grow. We develop representations and search algorithms that make these comparisons tractable.

## Recovering peptide identifications across studies

We developed **GLEAMS** to compare peptide spectra across entire repositories. Its neural network maps spectra into a compact space where measurements of the same peptide ion lie close together, making it possible to find related spectra across independent experiments.

By applying GLEAMS to hundreds of millions of spectra from public human proteomics studies, we showed that joint analysis across experiments can recover peptide identifications for previously unexplained spectra. An identification made in one experiment can thus help interpret a spectrum from an unrelated study.

We also uncovered groups of spectra that were repeatedly observed yet remained unassigned. These give researchers a resource for exploring the **dark proteome** by pinpointing reproducible molecular signals whose origins remain unknown.

<!-- selected_publications: bittremieux2022-gleams -->

## Consolidating repeated measurements

The same molecule can be measured repeatedly within a study and across public datasets. Recognizing and consolidating these repeated observations makes large-scale data analysis more efficient while providing opportunities to recover molecular information from multiple measurements. **Falcon** represents tandem spectra as compact vectors, indexes them for fast nearest-neighbor search, and uses clustering to group spectra that have many close neighbors. Representative spectra from these groups can reduce redundancy in downstream searches and provide a basis for building spectral libraries.

Together, Falcon and GLEAMS provide complementary approaches to organizing large-scale mass spectrometry data, supporting the construction of spectral libraries, the propagation of molecular identifications, and the exploration of systematically unidentified molecular signals.

<!-- selected_publications: bittremieux2025-falcon wang2026-incremental-msms -->

## Generating structural hypotheses for unknowns

Reference libraries contain only a portion of the chemical diversity observed in untargeted metabolomics. To extend that coverage, we built molecular networks across public datasets and linked unannotated spectra to their closest annotated neighbors. The **nearest-neighbor suspect spectral library** makes those unannotated spectra searchable alongside information about how they relate to reference compounds.

A suspect spectrum can help researchers recognize the same unknown in a new study. Shared fragments, shifted fragments, and the difference in precursor mass can then suggest what the unknown has in common with its annotated neighbor and what might distinguish them. Those relationships provide structural hypotheses that can be tested experimentally.

We used this approach to propose structures for previously unannotated acylcarnitines, natural product analogs, and drug metabolism. Researchers can search the library through GNPS or build a suspect library tailored to their own molecular networks.

<!-- selected_publications: bittremieux2023-suspect-library zhao2025-gnps-drug-library makni2026-suspect-library-composer -->

## Comparing samples by molecular phenotype

Samples can be chemically similar even when few of their molecules have been identified. **TreeMS2** compares whole collections of tandem mass spectra by using approximate nearest-neighbor search to find the closest spectral matches across samples. It summarizes those matches as distances between samples and uses them to reconstruct trees of molecular similarity. This brings a phylogenetic approach to measured proteomes and metabolomes without requiring an identification for each spectrum.

In bacterial proteomics, the resulting trees recovered relationships that agreed with established taxonomy. TreeMS2 also distinguished cell types from sparse single-cell proteomics data and grouped foods by their measured chemistry.

In studies of organisms, the trees reflect molecular phenotypes shaped by gene expression, metabolism, and the environment. Comparing them with sequence-based trees can reveal where molecular composition tracks evolutionary history and highlight divergences whose functional or environmental origins are worth investigating.

<!-- selected_publications: dierckx2026-treems2 -->
