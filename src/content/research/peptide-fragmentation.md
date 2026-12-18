---
name: 'Decoding the language of peptide fragmentation'
description: >-
  We develop models for _de novo_ peptide sequencing and scalable searches for unexpected
  modifications. These approaches recover peptides and modifications that routine proteomics
  searches can miss.
tags: ['proteomics']
selected_tools: ['casanovo', 'ann-solo']
order: 10
---

The peptides we can identify shape our picture of a proteome. A conventional search tests sequences derived from a reference database and a small set of chosen modifications. Peptides outside that search space can produce clear, reproducible spectra and still go unassigned. This matters when studying the peptides cells present to the immune system, characterizing microbial communities with incomplete reference genomes, or investigating how proteins are modified.

We develop two complementary ways to interpret that evidence. One learns to infer a peptide sequence directly from its fragmentation pattern. The other searches efficiently across a wide range of possible mass shifts to recover modified forms of peptides.

## Sequencing peptides beyond reference databases

We co-developed **Casanovo**, which treats _de novo_ peptide sequencing as a translation problem from tandem mass spectra to peptide sequences. A transformer neural network learns from spectra with known sequences and uses the relationships among fragment peaks to predict the sequence residue by residue. This lets the model infer peptide sequences directly from the spectrum, including candidates that a reference search would never consider.

We have used Casanovo to expand peptide recovery in immunopeptidomics and to analyze complex microbial mixtures with incomplete sequence references. We also applied it to recurring, unassigned spectra in public human proteomics data. The resulting sequence candidates give researchers a starting point for investigating the **dark proteome**, including peptide signals that have been measured repeatedly but remain unexplained.

<!-- selected_publications: yilmaz2022-casanovo yilmaz2024-casanovo -->

## Extending learned models across experiments

_De novo_ sequencing models learn from both peptide chemistry and the way their training data were collected. For example, training mostly on tryptic peptides can bias the predicted sequence termini, which matters for naturally processed peptides. Instrument platforms also differ in the fragmentation patterns they record. We characterize these sources of bias and optimize how we train models to reduce their impact across heterogeneous sources of variability, such as digestion protocols and instrument platforms.

Casanovo's learned scoring can also rank candidates in a conventional database search, and its representations can be used to build data-efficient models for predicting spectral quality, detecting spectra with contributions from multiple peptides, and predicting whether a peptide is modified. **CasanovoGUI** brings peptide sequencing, database searching, and inspection of the results into a desktop application.

<!-- selected_publications: straub2026-casanovo-improvements wen2026-casanovogui dammann2026-casanovotims -->

## Finding unexpected modifications

Post-translational modifications expand the ways a protein can act in a cell. Searching for many possible modifications at once is difficult because this requires considering a massive search space, leading to computational challenges and loss of sensitivity. **ANN-SoLo** uses approximate nearest-neighbor indexing to efficiently find promising candidates, then compares fragments while accounting for modification-induced mass shifts. This makes open modification searching practical without being constrained to a handful of prespecified modifications only.

We improve the sensitivity of these searches with semisupervised machine learning and extend their coverage with predicted spectra for peptides missing from experimental libraries. In a reanalysis of public SARS-CoV-2 protein-interaction data, open searching revealed previously unreported modification sites. Connecting those sites to the interaction data suggested new hypotheses about how phosphorylation and other modifications may influence virus–host interactions during infection.

<!-- selected_publications: bittremieux2018-ann-solo adams2022-sarscov2-modification arab2023-ann-solo-rescoring -->
