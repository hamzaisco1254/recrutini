# Assessment Center: validation roadmap and priorities

What is released, what must happen before anything else is, and in what order.

## Phase 1. Research and audit (done)

Result: [01-scientific-audit.md](01-scientific-audit.md). Two instruments can be offered as published
(both in English), one translation and one original set can be offered under an honest label, and
everything else needs a licence, a validation study or development work.

## Phase 2. First release (done)

| Module | Language of the items | Label shown to candidates |
| --- | --- | --- |
| Career interests: O*NET Interest Profiler Short Form | English only | Validated instrument; "In English only" on French pages |
| Personality: IPIP-NEO-120 | English | Validated instrument |
| Personality: IPIP-NEO-120 | French | Adaptation, not yet validated |
| Reasoning practice: 18 original questions | English, French | Experimental practice |
| Professional situations | none | In development, not offered |

Not released, on purpose: French or Arabic interest items; Arabic personality items; figural, spatial
or attention exercises; any situational judgment test; any percentile or comparison with other people.

## Owner actions that do not need development

| # | Action | Why |
| --- | --- | --- |
| 1 | Declare the Assessment Center processing to the INPDP, and check the authorisation for hosting data abroad | Organic Law 2004-63, articles 7, 51 and 52. Have a Tunisian lawyer confirm, including whether assessment results count as sensitive data. |
| 2 | Write to the National Center for O*NET Development (onet@onetcenter.org) to confirm that presenting the unmodified items in Recrutini's own interface is software integration under the Developer License, and register as a developer | Removes the one open point of interpretation in the licence |
| 3 | Name the psychologist who is scientifically responsible for the Assessment Center | Every later phase needs a qualified person to sign off translations, scoring keys and reports |
| 4 | Decide whether research use of anonymous answers will be proposed to candidates | Phase 3 needs data. It requires a separate, optional consent, never bundled with the consent to take the assessment. |

## Phase 3. Validation and expansion

Ordered by value to candidates against cost and risk.

### 3.1 French personality inventory: from "adaptation" to "validated"

The cheapest step with the largest reach, since the items are public domain.

1. **Expert review.** Two bilingual psychologists review the 120 French items against the English
   for meaning, register and suitability in Tunisia. Items already flagged: the two political items
   (28 and 88), and wording that is Canadian or loose ("prendre ça mollo", "confortable avec les
   gens", "J'agis de manière effrénée", "Je m'en prends aux autres").
2. **Forward and back translation** of every item that is changed, by independent translators, with
   a reconciliation meeting, following the ITC guidelines.
3. **Cognitive interviews.** Ten to fifteen Tunisian adults of varied education think aloud while
   answering. Items understood differently from the English intent are revised.
4. **Pilot.** At least 300 Tunisian adults for stable item statistics; 500 or more if a factor
   structure is to be tested.
5. **Reliability.** Alpha and omega per domain and facet; test-retest on a subsample after two to
   four weeks. Facets below about .60 are reported as indicative only or removed from the report.
6. **Construct validity.** Confirmatory or exploratory structural equation modelling of the five
   domains; correlations between facets and their domain; comparison with the published English
   structure.
7. **Measurement invariance** between the French and English versions, and between men and women,
   where the sample allows (configural, metric, scalar).
8. **Norms.** Only if the sample is large and described well enough to be a defensible reference
   group. Otherwise scores stay raw.

The label changes to "validated" only when steps 4 to 7 are documented and reviewed.

### 3.2 A French and Arabic interest inventory

The O*NET licence requires the validation study **before** release, so this is a research project
first and a feature second.

| Route | What it involves | Assessment |
| --- | --- | --- |
| A. Translate the O*NET Short Form | Team translation and back-translation as the manual itself advises (p. 137), cognitive interviews, a Tunisian validation sample, reliability, RIASEC structure, then release with the required notices | Strongest continuity with the English version and its occupation data. Slowest: nothing can be shown to candidates until the study is finished. |
| B. License the JVIS or JCE in French | Candidates take the test on the publisher's platform at a per-test price; Recrutini debriefs the publisher's report | Fastest validated French option. Costs money per candidate, and results stay on the publisher's platform. No Arabic. |
| C. Build on the Personal Globe Inventory | Confirm its licence terms, then translate and validate | Promising if the terms allow it; needs the cover-sheet terms read first |

Recommended: start B as a paid option for coached candidates if demand exists, and run A as the
long-term free option. For A, test the RIASEC structure explicitly: the six-type circular model does
not hold equally everywhere, and no Tunisian evidence exists.

Tunisian adaptation of the occupational content can start now, since it concerns the database
content (CC BY 4.0) and not the instrument: map the example occupations to the Tunisian
classification of occupations and to Tunisian training pathways, with a labour-market specialist.
Until that mapping is reviewed, the report keeps describing the occupations as U.S. examples.

### 3.3 Arabic

| Element | State | Needed |
| --- | --- | --- |
| Interface | The site exists in English and French only. Adding Arabic means a third language for the whole site, with right-to-left layout, not for the assessments alone. | Site-wide decision. Item content is already stored per language, so adding Arabic to an instrument is a content change; the stylesheet, written left-to-right, needs a right-to-left pass for the whole site. |
| Personality items | A volunteer Arabic translation of the 120 items exists, unvalidated, with response labels that differ from the original | The full procedure of 3.1, starting with expert review in Modern Standard Arabic and a decision on Tunisian usage |
| Interest items | No Arabic version of the O*NET instrument | Route A of 3.2 |

Arabic items written or machine-translated without that work would be an unreviewed adaptation of a
psychological instrument. They are not released.

### 3.4 Cognitive skills

No established test may be reproduced, and the open research item banks exclude public and commercial
use (see the audit). Two honest routes:

- **Licence a commercial battery** and send candidates to the publisher's platform.
- **Develop Recrutini's own items into a test.** Larger item pools per area, including figural
  (abstract) and spatial items, written to a specification; expert review; a pilot of several hundred
  candidates; item analysis (difficulty, discrimination, distractors); reliability; evidence of
  convergent validity against an established test taken under licence; checks of differential item
  functioning by gender and language. Until then every item stays labelled as practice.

Attention and concentration: no open instrument with norms was found. Not planned until a licensed
option is chosen.

Never to be claimed without that evidence: that the practice measures intelligence, predicts job
performance, or matches an employer's test.

### 3.5 Situational judgment test

Development procedure, from the SJT literature summarised in the audit:

1. **Competency framework.** Define, in writing, the constructs and their behavioural indicators:
   teamwork, conflict management, problem-solving, professional communication, decision-making,
   prioritisation, leadership. Each scenario targets one.
2. **Critical incidents.** Collect real situations from recruiters, managers and recent hires working
   in Tunisia.
3. **Response options** generated from experienced and inexperienced people, so that options differ
   in quality for real reasons.
4. **Scoring key by expert consensus**, from a separate panel of at least ten to twelve subject-matter
   experts. Scenarios on which experts disagree are dropped.
5. **Instruction type decided on purpose.** "What should be done" behaves more like a knowledge test;
   "what would you do" behaves more like a personality measure.
6. **Pilot** with more scenarios than the final form needs.
7. **Reliability by test-retest or parallel forms.** Internal consistency is not the right index for
   a multidimensional SJT.
8. **Validity and fairness:** relation to relevant outcomes and to other measures, subgroup
   differences, and sensitivity to coaching.

Until step 8 it stays out of the product, or appears only as clearly labelled practice with expert
rationales and no score interpretation.

## Rules that hold in every phase

- Nothing is called validated unless its own evidence, in its own language, has been read and cited.
- No coefficient, norm or percentile is shown that was not read in its source.
- No assessment result is used to select, rank or reject a candidate, and none is shown to an employer.
- Personality results never stand in for qualifications or job-related skills.
- A change to items, order, response format or scoring is a new version, and for a licensed instrument
  it may be a new instrument.

## Priorities

| Priority | Item | Depends on |
| --- | --- | --- |
| 1 | Owner actions 1 to 3 | Nothing |
| 2 | Expert review of the French personality items (3.1, steps 1 to 3) | A named psychologist |
| 3 | Tunisian mapping of the example occupations | A labour-market specialist |
| 4 | Pilot and validation of the French personality inventory (3.1, steps 4 to 8) | Research consent, sample |
| 5 | Decision between licensing JVIS/JCE and translating the O*NET instrument | Budget, demand |
| 6 | Situational judgment test development (3.5) | Subject-matter experts |
| 7 | Arabic, site-wide, then Arabic instruments | Site decision, then the 3.1 procedure |
| 8 | Cognitive test development or licensing (3.4) | Budget |
