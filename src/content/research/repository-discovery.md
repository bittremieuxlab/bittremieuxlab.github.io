---
name: 'Repository-scale molecular discovery'
description: 'Public mass spectrometry repositories contain a wealth of unexplored biological and chemical information. We develop scalable algorithms to connect hundreds of millions of spectra, learn their underlying relationships, and propagate knowledge across experiments. By analyzing mass spectrometry data collectively rather than in isolation, we uncover molecular diversity and biological relationships that are inaccessible through conventional analyses of individual datasets.'
tags: ['proteomics', 'metabolomics']
selected_tools: ['gleams', 'falcon', 'suspect-library', 'treems2']
order: 30
---

## Turning public data repositories into molecular knowledge bases

Decades of mass spectrometry research have generated an enormous collection of publicly available proteomics and metabolomics data, capturing molecular observations across organisms, environments, diseases, and experimental conditions. Yet these datasets are predominantly analyzed in isolation, leaving much of their collective information unexplored.

We view public data repositories not merely as archives of completed experiments, but as continuously expanding molecular knowledge bases. Our research develops scalable computational methods to uncover relationships between hundreds of millions of mass spectra, enabling discoveries that could not emerge from the analysis of individual experiments alone.

## Learning the molecular landscape of mass spectra

Comparing mass spectra across entire data repositories presents a fundamental computational challenge: exhaustive pairwise comparisons become prohibitively expensive as data volumes increase. Moreover, conventional spectral similarity measures do not necessarily capture the underlying molecular relationships.

To address this challenge, we developed **GLEAMS**, a deep twin neural network that maps mass spectra into a compact latent space. Through contrastive learning, the model learns to position spectra originating from the same peptide close together, creating a shared molecular landscape in which spectra from different experiments can be efficiently compared.

By applying GLEAMS to hundreds of millions of publicly available human proteomics spectra, we demonstrated how joint analysis across experiments can recover peptide identifications for previously unexplained spectra. Molecular knowledge acquired in one experiment can thus inform the interpretation of spectra in entirely unrelated datasets.

Beyond these additional identifications, we uncovered vast collections of repeatedly observed yet unidentified spectra. These constitute a rich resource for exploring the dark proteome: molecular signals that are consistently detected experimentally but remain unexplained by existing computational approaches.

<!-- selected_publications: Bittremieux2022 -->

## Organizing massive collections of molecular observations

The same molecule can be measured thousands of times across independent mass spectrometry experiments. Recognizing and consolidating these repeated observations makes large-scale data analysis more efficient while providing opportunities to recover molecular information from multiple measurements.

We developed **falcon**, a spectrum clustering algorithm that groups highly similar spectra without requiring prior knowledge of their molecular identities. Repeated molecular observations can subsequently be consolidated into representative spectra, reducing data redundancy while preserving relevant molecular information.

Together, falcon and GLEAMS provide complementary approaches to organizing large-scale mass spectrometry data, supporting the construction of spectral libraries, the propagation of molecular identifications, and the exploration of systematically unidentified molecular signals.

<!-- selected_publications: Bittremieux2021b Wang2026 -->

## Discovering chemical diversity through knowledge propagation

In untargeted metabolomics, only a small fraction of experimentally observed mass spectra can typically be annotated through comparison with reference spectral libraries. However, many unidentified spectra originate from molecules that are structurally related to compounds we already know.

By constructing molecular networks across hundreds of millions of publicly available metabolomics spectra, we developed the **nearest-neighbor suspect spectral library**, a data-driven resource that extends existing molecular knowledge beyond experimentally characterized reference compounds.

The library captures previously unannotated spectra representing candidate structural analogs of known compounds. Each entry connects an unknown spectrum to its annotated molecular neighbor, providing information about their spectral relationship and mass difference. Rather than assigning an exact chemical structure, these relationships provide interpretable hypotheses about the molecular identity of previously unexplained signals.

This approach effectively expands the chemical space accessible through spectral library searching by harnessing the collective experimental observations of the metabolomics community. We demonstrated its utility in characterizing acylcarnitine diversity, exploring natural product analogs, and investigating drug metabolism.

Integrated into the GNPS ecosystem, the suspect spectral library makes repository-scale molecular knowledge directly available for the interpretation of new metabolomics experiments.

<!-- selected_publications: Bittremieux2023a Zhao2025a Makni2026 -->

## Reconstructing biological relationships from molecular phenotypes

Traditional molecular phylogenetics reconstructs evolutionary relationships from genetic sequences. However, an organism's genome represents only its genetic blueprint. Its proteome and metabolome capture how that blueprint is expressed, regulated, and shaped by environmental influences.

With **TreeMS2**, we extend the principles of molecular phylogenetics to mass spectrometry-based proteomics and metabolomics. Rather than relying on identified proteins, peptides, or metabolites, TreeMS2 directly compares collections of tandem mass spectra to quantify molecular similarity between biological samples.

In bacterial proteomics, TreeMS2 reconstructs relationships that closely resemble established taxonomic classifications without requiring genetic sequence information. In single-cell proteomics, it distinguishes different cell types directly from sparse spectral measurements. Applied to food metabolomics, it reveals relationships between foods based on their biochemical composition.

This introduces a complementary perspective to sequence-based phylogenetics: organizing biological systems according to their experimentally observed molecular phenotypes. Whereas genomic comparisons primarily capture evolutionary history, proteomic and metabolomic comparisons additionally reflect functional biology and environmental influences.

<!-- selected_publications: Dierckx2026 -->

## From individual spectra to interconnected molecular knowledge

Across these projects, a shared principle is that the information contained in a mass spectrum extends beyond its individual molecular identity.

Repeated observations provide evidence of reproducible molecular signals, neighboring spectra reveal potential structural relationships, and similarities between entire collections of spectra expose biological organization.

By developing algorithms that operate at the scale of public data repositories, we exploit these relationships to transform disconnected experimental observations into reusable molecular knowledge.
