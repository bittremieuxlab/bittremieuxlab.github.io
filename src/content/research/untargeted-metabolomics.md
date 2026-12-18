---
name: 'Exploring the uncharted metabolome'
description: >-
  For metabolites missing from spectral libraries, we train models to find structural analogs and
  rank candidate structures, with a focus on testing how well their predictions generalize to
  unfamiliar compounds and independent datasets.
tags: ['metabolomics']
selected_tools: ['simba']
order: 20
---

Untargeted metabolomics detects chemical diversity well beyond the compounds represented in spectral libraries. An unmatched signal might come from a pathway intermediate, a natural product, or a drug metabolite. Even without an exact molecular annotation, the fragmentation pattern can still carry evidence about the molecule's chemical groups and its relationship to known compounds.

We build models that use this evidence at different levels. A related compound can suggest a molecular family or a plausible transformation. A ranked list of structures can guide which standards to measure or which candidates to characterize experimentally. Making reliable predictions on unfamiliar chemistry is central to the problem.

## Finding chemical relatives with SIMBA

Spectra from structurally related molecules can look quite different when a small chemical change affects how a compound fragments. The ability of conventional matching scores to retrieve analogs depends on the compound class and on the type and position of the structural change.

**SIMBA** learns directly from pairs of tandem spectra to estimate how much of the molecular graph two compounds share and how many substructure edits separate them. This approach retrieved structurally closer analogs than alternative methods. It also turns spectral comparisons into chemically interpretable results that can guide follow-up, even when a molecule differs from its nearest reference by several changes.

<!-- selected_publications: bittremieux2022-spectral-alignment piedrahitagiraldo2026-simba -->

## Ranking candidate structures with Spectrawl

Chemical databases include structures for many more compounds than spectral libraries cover. We are developing **Spectrawl** to search that larger space by learning which molecular substructures leave recognizable signatures in fragment spectra. The model uses that information to rank candidate structures according to how well their chemistry agrees with the observed spectrum.

This complements analog searching. An analog suggests what an unknown molecule resembles, while structure retrieval gives researchers a shortlist of specific compounds to investigate, including compounds for which no experimental reference spectrum is available.

## Testing generalization across compounds and datasets

To discover new compounds, annotation methods must be able to interpret chemistry that was poorly represented during training. We helped develop **MassSpecGym**, a shared benchmark for structure retrieval, _de novo_ structure generation, and spectrum prediction. It separates molecules by structural dissimilarity so that test results reflect how models handle unfamiliar structures.

We complement these benchmarking efforts with independent reproducibility and generalizability studies of existing computational metabolomics methods. By reproducing published results, evaluating performance on independent datasets, and systematically investigating individual model components, we examine which methodological innovations genuinely contribute to molecular annotation performance.

<!-- selected_publications: heirman2024-mist-reusability bushuiev2024-massspecgym -->

## Predicting which spectra will be identifiable

Decisions about which ions to fragment determine what an untargeted experiment can discover. We are investigating how well the precursor scan and acquisition settings can predict whether a follow-up fragment spectrum will support an identification. We use **positive-unlabeled learning** because a missing annotation can reflect low-quality data or a gap in the reference library. Confirmed identifications provide examples the model can learn from, while unlabeled spectra can include both informative and ambiguous measurements.

The goal is to use this prediction during acquisition, when several candidate ions can compete for limited instrument time. Prioritizing ions that are likely to yield interpretable spectra could help an experiment collect more useful evidence in the first place.

<!-- selected_publications: bekbergenova2026-pu-ms2-identifiability -->
