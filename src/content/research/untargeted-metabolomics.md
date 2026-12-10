---
name: 'Exploring the uncharted metabolome'
description: 'The vast majority of molecular signals detected in untargeted metabolomics remain unexplained. By learning the chemical information encoded in mass spectra, we develop artificial intelligence methods that reveal structural relationships between molecules and connect experimental observations to molecular structures, expanding our ability to explore the chemical diversity of biological systems.'
tags: ['metabolomics']
selected_tools: ['simba', 'spectrawl']
order: 20
---

## Making unexplored chemical diversity accessible

Untargeted mass spectrometry-based metabolomics provides a powerful window into the chemical composition of biological systems. However, despite the ability to detect thousands of molecular signals in a single experiment, only a small fraction can typically be annotated. A fundamental limitation is that conventional spectral library searching requires experimentally measured reference spectra, which are available for only a minority of known chemical compounds.

Our research develops artificial intelligence methods that learn how molecular structure is encoded in tandem mass spectra. By moving beyond exact spectral matching toward structural similarity prediction and molecular structure retrieval, we expand the chemical diversity that can be characterized through untargeted metabolomics.

## Discovering structurally related molecules

Many unannotated mass spectra originate from molecules that are structurally related to known compounds. These may represent intermediates in metabolic pathways, previously uncharacterized natural products, drug metabolites, or other molecular derivatives. Recognizing such structural relationships provides valuable chemical information even when the exact molecular identity remains unknown.

However, conventional spectral similarity measures, such as modified cosine similarity, do not adequately capture the structural complexity of small molecules. Spectral similarity does not necessarily translate into structural similarity, particularly when molecules differ by multiple chemical modifications.

To address this challenge, we developed **SIMBA**, a transformer-based neural network that learns to predict structural differences between molecules directly from their tandem mass spectra.

A distinctive aspect of SIMBA is that it moves beyond abstract spectral similarity scores toward chemically interpretable measures of molecular relatedness. By jointly predicting complementary molecular graph distances, SIMBA estimates both the number of structural modifications separating two molecules and the extent of these modifications at the atomic and bond level.

This enables the systematic discovery of structural analogs, including molecules that differ through multiple chemical transformations. Rather than relying on exact matches to reference spectra, SIMBA exploits existing spectral libraries as entry points into a much broader chemical space, providing interpretable structural hypotheses for previously unexplained molecular signals.

<!-- selected_publications: Bittremieux2022c PiedrahitaGiraldo2026 -->

## Connecting mass spectra to molecular structures

While analog searching extends molecular annotation to the chemical neighborhoods surrounding reference compounds, molecular structure databases encompass a considerably larger chemical space than spectral libraries. Searching these databases directly makes it possible to annotate molecules for which no experimental reference spectra are available.

We developed **Spectrawl** to bridge the gap between experimental mass spectra and molecular structure databases. The central idea is to learn representations of molecular substructures directly from tandem mass spectra, exploiting the relationship between molecular fragmentation and the chemical building blocks of small molecules.

By learning which structural characteristics are encoded in fragmentation patterns, Spectrawl connects experimental spectra to candidate molecular structures. This enables molecular annotation without requiring a previously measured reference spectrum for the compound itself.

Through its substructure representation learning approach, Spectrawl achieves state-of-the-art molecular annotation performance, demonstrating the value of learning chemically meaningful representations from mass spectrometry data.

Together, SIMBA and Spectrawl provide complementary strategies for exploring the unannotated metabolome: discovering structural relationships between experimentally observed molecules and retrieving candidate structures from the much larger universe of known chemical compounds.

<!-- selected_publications: DeWaele2027 -->

## Establishing rigorous benchmarks for computational metabolomics

Meaningful progress in AI-driven molecular annotation requires more than developing increasingly sophisticated neural networks. It also requires rigorous evaluation to establish whether computational methods genuinely generalize to previously unseen chemical structures.

We contributed to the development of **MassSpecGym**, a community-driven benchmark for machine learning-based molecular discovery from tandem mass spectra. MassSpecGym establishes standardized datasets, evaluation protocols, and computational challenges for molecular structure retrieval, _de novo_ structure generation, and spectrum prediction.

Importantly, its evaluation framework explicitly challenges models to generalize beyond the chemical structures encountered during training. This enables more meaningful comparisons between computational approaches and facilitates collaboration between the metabolomics and machine learning communities.

We complement these benchmarking efforts with independent reproducibility and generalizability studies of existing computational metabolomics methods. By reproducing published results, evaluating performance on independent datasets, and systematically investigating individual model components, we examine which methodological innovations genuinely contribute to molecular annotation performance.

These efforts establish a scientific foundation for developing computational methods that are not only accurate on benchmark datasets, but whose capabilities and limitations are understood when applied to new experimental data.

<!-- selected_publications: Heirman2024 Bushuiev2024 -->
