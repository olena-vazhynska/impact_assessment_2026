// Immersive learning — each participant's individual journey through the
// integrated exercise (the Country Evidence Dossier), as a mini dashboard that
// refreshes every week from their submissions. Visible in both the plain and
// the participant view.
//
// HOW THE WEEKLY REFRESH WORKS
// ----------------------------
// `currentWeek` is the last week whose assignment has been marked. After each
// week's forum/assignment deadline:
//   1. bump `currentWeek` (1 after week 1, 2 after week 2, …) and `updated`;
//   2. for each participant who submitted, set that week's `journey` step to
//      "draft" | "submitted" | "revised" and add a one-line `key`;
//   3. fill the Evidence Map cells their submission produced — set `status`
//      ("green" evidence exists · "amber" partial/proposed · "red" gap) and a
//      short `text` on the matching {level, method} cell. Cells left out stay
//      grey ("not yet assessed"). This is the same 4×6 map as the dossier.
//   4. add a `logbook` row: confidence 1–5, what moved it, feedback, what changed.
// The dashboard reads this file — nothing else to touch.
//
// Everything below the roster fields comes from the participants' own weekly
// dossiers (Chapters 1–7, Weeks 1–7, including the Final Presentation and the
// Technical Memo). No marks, scores or assessment comments
// are held here; `confidence` is the participant's own self-rating from their
// Evidence Lead's Logbook. Participants with no entry beyond the roster have
// not submitted. Note that this is a static site and the participant-view gate
// is light deterrence only — anything confidential belongs on the eCampus.
//
// The "Amrosea — worked example" entry in the dropdown is NOT a participant; it
// reuses the Amrosea teaching dataset (data/samples.js) as a reference of what
// a complete dashboard looks like.

window.IMMERSIVE = {
  currentWeek: 7,                 // last marked week; bump after each deadline
  startDate: "2026-10-05",
  updated: "2026-12-20",
  exampleId: "amrosea",           // worked example, read from window.SAMPLE_RECORDS

  // Evidence Map axes — identical to the Country Evidence Dossier.
  levels: [
    { id: "input", label: "Inputs & activities" },
    { id: "output", label: "Outputs" },
    { id: "outcome", label: "Outcomes" },
    { id: "impact", label: "Impacts" }
  ],
  methods: [
    { id: "admin", label: "Admin data" },
    { id: "survey", label: "Household survey" },
    { id: "microsim", label: "Microsimulation" },
    { id: "ie", label: "Impact evaluation" },
    { id: "distribution", label: "Distributional" },
    { id: "qual", label: "Qualitative" }
  ],

  // The integrated exercise as a seven-step learning path. Each step names the
  // dossier stations it covers and the Evidence Map columns (method ids) its
  // submission fills — so the map visibly grows one or two columns per week.
  journey: [
    { ch: 1, week: 1, due: "2026-10-12", title: "Impacts & system map",
      stations: ["S0 Country Passport", "S1 Impact explorer", "S2 System map"],
      fills: ["admin"], feeds: "Slides 2–3 · Memo 1–2",
      focus: "Frame the Minister's Question, map the scheme inventory, pick the anchor scheme." },
    { ch: 2, week: 2, due: "2026-10-19", title: "Theory of change & indicators",
      stations: ["S3 Theory of change", "S4 Indicator calculator"],
      fills: ["admin"], feeds: "Slides 3–4 · Memo 2–3",
      focus: "Build the results chain and compute coverage & adequacy from admin data." },
    { ch: 3, week: 3, due: "2026-10-26", title: "Survey evidence & simulation",
      stations: ["S5 Survey scanner", "S6 Microsimulation"],
      fills: ["survey", "microsim"], feeds: "Slides 5–6 · Memo 4",
      focus: "Can the household survey measure the impacts? Simulate a benefit change." },
    { ch: 4, week: 4, due: "2026-11-02", title: "Causal impact & distribution",
      stations: ["S7 Impact evaluation", "S8 Who gets what"],
      fills: ["ie", "distribution"], feeds: "Slides 6–7 · Memo 4",
      focus: "Design a credible causal evaluation; analyse who benefits across groups." },
    { ch: 5, week: 5, due: "2026-11-09", title: "Qualitative evidence & priorities",
      stations: ["S9 Qualitative design", "S10 Evidence priorities"],
      fills: ["qual"], feeds: "Slide 8 · Memo 4",
      focus: "Design the 'why' evidence, then read the whole map and pick top-three actions." },
    { ch: 6, week: 6, due: "2026-11-16", title: "Situation Room & presentation",
      stations: ["S11 Situation Room", "Presentation prep"],
      fills: [], feeds: "Slides 9–10 · Memo 5",
      focus: "Weigh a reform as a team; assemble the slide deck." },
    { ch: 7, week: 7, due: "2026-12-06", title: "Technical Memo",
      stations: ["S12 National plan"],
      fills: [], feeds: "Final assessment (20 pts)",
      focus: "Deliver the national plan for impact assessment." }
  ],

  // Participants, with everything their Weeks 1–7 dossiers produced. Roster
  // fields (name, country, region, organisation, role) come from the cohort
  // list; focus, minister_question, hunch, headline, journey, cells and
  // logbook are taken from the submitted chapters. A participant carrying
  // roster fields only has not submitted.
  participants: [
    { id: "p-simoes", name: "Ercília Simões", country: "Angola", region: "Africa",
      organisation: "MASFAMU", role: "National Director",
      focus: { anchor_scheme: "Kwenda — Programa de Fortalecimento da Protecção Social",
               function: "General social assistance",
               scheme_type: "Non-contributory · cash transfer · targeted",
               target_group: "Vulnerable households in the lowest poverty quintiles" },
      minister_question: "Will we be able to implement Kwenda with the country's own resources beyond 2029, ensuring coverage and adequacy and taking the population growth rate into account?",
      hunch: "Coverage has scaled up to its baseline goals, but adequacy remains a structural challenge: the Kz 11,000 transfer (about USD 12) is under macroeconomic pressure.",
      headline: "The Kz 11,000 transfer is about 90% of the Kz 12,181 poverty line (2024); 71% of beneficiaries are women",
      journey: {
        1: { status: "submitted", key: "12 schemes inventoried in Portuguese and English; Kwenda set as the anchor, with over 80% of workers informally employed" },
        2: { status: "submitted", key: "Adequacy about 90% of the poverty line; 71/29 female–male split; the coverage numerator still to reconcile" },
        3: { status: "draft", key: "IDREA 2018–19 identified (12,448 households), but it predates Kwenda, so no national survey can yet identify the scheme" },
        4: { status: "submitted", key: "Counterfactual built on the phased comuna rollout — PSM-DiD, 4,000 households, baseline before the first payment, midline at 12 months, endline at 24–36" },
        5: { status: "draft", key: "The cost of collecting the cash named as an administrative blind spot, with payment brigades proposed; 5.1 repeats one design across all three outcomes" },
        6: { status: "submitted", key: "Eleven-slide deck; three priorities built on existing infrastructure — CASIs, ADECOS and the Cadastro Social Único — given 8.16% inflation and debt at 51.2% of GDP" },
        7: { status: "draft", key: "Memo delivered with a CSU cross-match against SIGFE, INSS and bank records as the quick win; the closing-the-loop annex and final confidence check left as template text" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "12 schemes inventoried with institution, legal basis and programme type" },
        { level: "output", method: "admin", status: "amber", text: "Coverage numerator of 7,768,030 does not reconcile with the 1,751,621 beneficiaries in the inventory" },
        { level: "outcome", method: "admin", status: "green", text: "Kz 11,000 transfer against a Kz 12,181 poverty line — about 90%; 71% of recipients women" },
        { level: "output", method: "survey", status: "amber", text: "IDREA 2018–19: welfare aggregate, adult equivalence and the four A-MPI dimensions set out" },
        { level: "outcome", method: "survey", status: "red", text: "IDREA 2018–19 predates Kwenda (2021), so the scheme cannot be identified in any national survey" },
        { level: "outcome", method: "ie", status: "amber", text: "PSM-DiD on comunas scheduled for later rollout phases; 4,000 households, baseline, midline at 12 months, endline at 24–36" },
        { level: "impact", method: "distribution", status: "amber", text: "Female beneficiaries and the old-age minimum against the poverty line by microsimulation; who finances Kwenda has no data source yet" },
        { level: "output", method: "qual", status: "amber", text: "The time and money a beneficiary spends collecting the cash — named as a blind spot in the administrative record; payment brigades proposed" },
        { level: "outcome", method: "qual", status: "amber", text: "Interviews and focus groups designed, but the same method, participants and sampling repeat across all three outcomes" }
      ],
      logbook: [
        { wk: 2, confidence: 4, moved: "Council contributions and existing programme data", feedback_from: "Ministry of Finance", changed: "Reframed the question around whether poverty reduction justifies continuity on domestic resources beyond 2029" },
        { wk: 3, confidence: 4, moved: "Survey identified and the poverty measure set out", feedback_from: "NSO survey manager", changed: "Added the adult-equivalence scale, economies of scale within households and the four A-MPI dimensions" },
        { wk: 4, confidence: 4, moved: "Recorded as unmoved: the counterfactual now uses something real — the phased comuna rollout — but the method row, the identification row and the sampling row do not yet name the same design", feedback_from: "Social partner (row left blank)", changed: "Added a PSM-DiD design on neighbouring comunas in later phases, a 4,000-household sample with baseline, midline and endline, and the role of the Sobas among the ethical risks" },
        { wk: 5, confidence: 5, moved: "Recorded at 5 after the Council exchange, while the same chapter identifies an unmeasured blind spot and leaves the Assumption Register's method and status columns empty", feedback_from: "Community representative", changed: "Named the collection cost that the administrative data cannot see and proposed payment brigades to move it from families to the system" }
      ] },

    { id: "p-sebastian", name: "Sean Sebastian", country: "Belize", region: "Americas",
      organisation: "Social Security Board", role: "Manager, Statistical Services",
      focus: { anchor_scheme: "Retirement Pension, Long-Term Benefits Branch (Social Security Act, Cap. 44)",
               function: "Old age",
               scheme_type: "Contributory social insurance · cash, monthly for life · earnings-related with a statutory minimum, not means-tested",
               target_group: "Insured persons aged 65+ (or 60–64 and not employed) with at least 500 weekly contributions" },
      minister_question: "Should the SSB raise the minimum Retirement Pension (BZ$47 a week, about BZ$204 a month) toward the national poverty line and index pensions to inflation, given its likely effect on old-age poverty and consumption in pensioner households, especially women's, and on the Long-Term Benefits Branch's solvency?",
      hunch: "A higher, indexed minimum would sharply cut poverty among the lowest-paid pensioners, most of them women and rural, at modest cost if few sit at the floor — but the larger exclusion is the 500-contribution qualifying threshold, which a higher minimum does not touch.",
      headline: "44% of Belizeans aged 65+ receive an SSB retirement pension (men 55%, women 34%), and the minimum pension is 40% of the poverty line",
      journey: {
        1: { status: "submitted", key: "System map across nine functions; the Two-Thirds-style contributory pillar dominant, 12,372 pensioners at end-2025 and reserves projected to deplete around 2046" },
        2: { status: "submitted", key: "Coverage 44.4% of those aged 65+ (men 54.5%, women 34.3%); 37% of 2025 retirement claims ended in a one-off grant, 42.5% for women" },
        3: { status: "submitted", key: "HBS records every member's social security number at IB2a, so linkage can identify pensioners exactly; SPOT on Fiji doubles the poverty cut for 1.2% of GDP" },
        4: { status: "submitted", key: "Fuzzy RDD at the 500-contribution threshold, about 3,000 households and a pre-specified 10% smallest effect that matters" },
        5: { status: "submitted", key: "Three qualitative designs on who controls the pension and why workers fall short of 500 weeks, plus participatory resource-flow mapping" },
        6: { status: "submitted", key: "Gap map makes the missing link between pension receipt and household poverty decisive; a pilot linkage on HBS 2018/19 added as a quick win" },
        7: { status: "not_started", key: "" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "Contributions at 10% of insurable earnings, reserves BZ$818.6m; 128,277 contributors — 70.0% of the labour force" },
        { level: "output", method: "admin", status: "green", text: "12,372 retirement pensioners (7,610 men, 4,762 women), 688 one-off grants; minimum BZ$204 and average BZ$586 a month" },
        { level: "outcome", method: "admin", status: "green", text: "Coverage 44.4% of those aged 65+, a 20-point gender gap; the minimum is 40.1% of the poverty line, the average 37.8% of the average wage" },
        { level: "impact", method: "admin", status: "red", text: "Nothing links pension records to household income or poverty, and nothing is held on the 15,479 people aged 65+ without a pension" },
        { level: "input", method: "survey", status: "amber", text: "HBS item IB2a records every member's social security number — the route to linkage — but asks nothing about contributions paid" },
        { level: "output", method: "survey", status: "red", text: "Item II6.4 pools the SSB pension with public-service, private and foreign pensions, so the scheme cannot be separated" },
        { level: "impact", method: "survey", status: "amber", text: "42.6% of people aged 65+ were poor in 2018, and 45% of those living alone, but no table reports poverty by pension receipt" },
        { level: "impact", method: "microsim", status: "amber", text: "ESCAP SPOT on Fiji: raising the floor more than doubles the poverty cut, 7.1% to 15.8%, at 1.2% of GDP — comparator data, and it overstates Belize's gain" },
        { level: "outcome", method: "ie", status: "amber", text: "Fuzzy RDD at 500 contributions with a DiD extension once the minimum rises; about 3,000 households, BZ$555,000, results 2028" },
        { level: "input", method: "distribution", status: "amber", text: "Fiscal incidence on contributions by quintile designed; the HBS does not ask whether contributions are paid, so it needs the linkage" },
        { level: "outcome", method: "qual", status: "amber", text: "About 30 private interviews with pensioners paid at or near the minimum on who decides how the pension is spent — A3, which the simulation assumes away" },
        { level: "input", method: "qual", status: "amber", text: "25 life histories with grant recipients and near-threshold pensioners on why people fall short of 500 weeks: informality, care breaks, unpaid contributions" }
      ],
      logbook: [
        { wk: 2, confidence: 2, moved: "Unchanged from Week 1: the indicators establish coverage and adequacy, but nothing connects a pension to household welfare", feedback_from: "Ministry of Finance", changed: "Built the theory of change with A1 as the riskiest link, and computed eleven indicators including the 20-point gender coverage gap" },
        { wk: 3, confidence: 2, moved: "The audit found the route to the answer — the HBS already records each member's social security number — and the simulation gave an order of magnitude, but both rest on Fiji's data and favourable assumptions", feedback_from: "NSO survey manager (none received)", changed: "Audited six questionnaire items with exact wording, proposed three survey improvements and added the SPOT baseline and reform scenario with its limits" },
        { wk: 4, confidence: 2, moved: "A credible design now exists with a pre-specified smallest effect that matters, but there is no result yet and the power check demands a larger sample than first planned", feedback_from: "Social partner (Tripartite Council; none received)", changed: "Added pre-registration, a tripartite steering group, consent for linkage and a financing outcome for employers; raised the sample to about 3,000 households" },
        { wk: 5, confidence: 2, moved: "Flat since Week 1. The qualitative design closes the 'why' gaps — who controls the pension and why people fall short of 500 contributions — but there are still no Belize results", feedback_from: "Community representative", changed: "Designed three qualitative studies and participatory resource-flow mapping; added entry through village alcaldes, local languages, a safeguarding referral plan and snowball sampling for people who never registered" },
        { wk: 6, confidence: 2, moved: "The synthesis shows a clear route — linkage, RDD and qualitative work could answer the question by 2028 — but no Belize evidence on household effects exists yet", feedback_from: "Facilitator; live session with the Council as Chief of Staff", changed: "Built the gap map and the assessment of approaches, and after the facilitator asked when the 2025/26 HBS would be available, added a pilot linkage on HBS 2018/19 as a quick win" }
      ] },

    { id: "p-aitimova", name: "Shynar Aitimova", country: "Kazakhstan", region: "Europe & Central Asia",
      organisation: "State Social Insurance Fund", role: "Chief Manager",
      focus: { anchor_scheme: "Social Payment for Job Loss (State Social Insurance Fund)",
               function: "Unemployment",
               scheme_type: "Contributory social insurance · cash · no income or poverty test",
               target_group: "Registered unemployed with at least six months of insurance" },
      minister_question: "How will reducing the maximum payment period from six to three months, starting on 1 January 2027, affect people's return to work and their financial security?",
      hunch: "A shorter payment period may help some people return to work faster, but it may also increase financial problems for those who need longer to find a job.",
      headline: "More than 314,500 people received job-loss payments in January–August 2026 — a beneficiary count, not a coverage rate",
      journey: {
        1: { status: "submitted", key: "All nine functions mapped; 314,500 recipients and KZT 101bn recorded for January–August 2026" },
        2: { status: "submitted", key: "Reform-specific theory of change built; five of six indicator rows not calculable for want of a denominator" },
        3: { status: "submitted", key: "Survey verified down to forms D 003 and D 004; D 004 pools the job-loss payment with all other benefits" },
        4: { status: "submitted", key: "Entitlement-exposure difference-in-differences assigned on pre-2027 rules; no power calculation or cost figure yet" },
        5: { status: "submitted", key: "Three qualitative designs on the same 4–6 against 1–3 month exposure groups as the DiD; financial diaries with follow-ups at months 3, 6 and 12" },
        6: { status: "submitted", key: "Ten-slide deck setting the 2027 reform against ILO benchmarks — C102 allows 13 weeks in 12 months, C168 sets 26 weeks a spell" },
        7: { status: "submitted", key: "Memo advises measuring verified employment, earnings and hardship before calling the reform a success; lost protection may exceed the employment gain" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "Social Code rules documented: 0.45 replacement coefficient, contribution-period factor, financing" },
        { level: "output", method: "admin", status: "green", text: "314,500 recipients and KZT 101bn, January–August 2026 (SSIF)" },
        { level: "outcome", method: "admin", status: "red", text: "No record links benefit history to later employment or earnings; eligible non-recipients unknown" },
        { level: "output", method: "survey", status: "amber", text: "2025 BNS Household Budget Survey verified down to statistical forms D 003 and D 004" },
        { level: "outcome", method: "survey", status: "red", text: "D 004 section 3 groups the job-loss payment with all other social benefits" },
        { level: "impact", method: "microsim", status: "amber", text: "Mechanical entitlement illustration only, explicitly labelled as not an impact estimate" },
        { level: "outcome", method: "ie", status: "amber", text: "DiD comparing 4–6 against 1–3 months of entitlement under pre-2027 rules; no MDE yet" },
        { level: "impact", method: "distribution", status: "amber", text: "Distributional and economic questions set out; the claimant-level panel does not yet exist" },
        { level: "outcome", method: "qual", status: "amber", text: "Claimant interviews, adviser KIIs and job-search timelines on why some return to work and others do not; eligible non-claimants included to reach A1" },
        { level: "impact", method: "qual", status: "amber", text: "Financial diaries and household income–expenditure mapping after entitlement ends, with follow-ups at months 3, 6 and 12" }
      ],
      logbook: [
        { wk: 1, confidence: 2, moved: "Legal documents and aggregate SSIF statistics are available; the causal effect of the new rules is unknown", feedback_from: "Fellow Evidence Lead", changed: "Defined the question, the anchor scheme, the stakeholders and the main evidence gaps" },
        { wk: 2, confidence: 2, moved: "Observable indicators and critical data gaps defined, but no causal evidence and no SSI workbook", feedback_from: "Ministry of Labour (reply not received)", changed: "Added a reform-specific theory of change, baseline figures and three testable assumptions" },
        { wk: 3, confidence: 2, moved: "Survey design, poverty definition and the D 004 combined item verified; still no SSIF-linked microdata", feedback_from: "NSO survey manager (reply not received)", changed: "Audited five modules, proposed three improvements and documented a rule-based entitlement illustration" },
        { wk: 4, confidence: 2, moved: "A clearer counterfactual and linked-data plan, but no claimant panel, pre-trend test or post-2027 outcome", feedback_from: "Social partner (reply not received)", changed: "Added an entitlement-exposure DiD, financial-hardship outcomes and three updated assumptions" },
        { wk: 5, confidence: 2, moved: "Qualitative methods, respondent groups and repeat follow-up are now specified, but the linked person-level records and the 2027 outcomes still do not exist", feedback_from: "Community representative (reply not received — fourth week running)", changed: "Designed three outcome-specific studies on the same exposure groups as the DiD, included eligible non-claimants to reach non-take-up, and extended the independent-researcher safeguard to the initial thematic coding" },
        { wk: 6, confidence: 2, moved: "Held at 2 on slide 10: the whole system is now mapped against the reform, but nothing in it establishes an employment effect", feedback_from: "Live session — Council as Chief of Staff", changed: "Built the ten-slide deck, set the 2027 reform against the ILO duration benchmarks and ranked three priorities around a linked SSIF–employment panel" },
        { wk: 7, confidence: 2, moved: "Unchanged at 2: the design is clearer, but causal evidence is still missing and no later Council score is recorded", feedback_from: "No formal Council verdict documented", changed: "Delivered the memo: entitlement losses can be estimated and SSIF savings illustrated, but faster re-employment cannot be, so the advice is to measure verified employment, earnings and hardship first and add safeguards for the households that lose most" }
      ] },

    { id: "p-mamo", name: "Bernard Mamo", country: "Malta", region: "Europe & Central Asia",
      organisation: "Ministry for Social Policy (MSPC)", role: "Senior Manager",
      focus: { anchor_scheme: "Two-Thirds Pension, National Contributory Pension Scheme (Cap. 318)",
               function: "Old age (the wider scheme also covers invalidity and survivors)",
               scheme_type: "Contributory · cash, periodic · earnings-related, not means-tested",
               target_group: "Insured employees and self-employed persons reaching pension age" },
      minister_question: "Should the Government phase non-basic wages into the tripartite contribution base over four years (25%, 50%, 75%, 100%), capped at the MPI and assessed annually, given its effect on take-home pay and pension adequacy for women and men below the MPI, and on the system's long-term sustainability?",
      hunch: "Limited added pension liability, since basic wages are rising faster than the MPI and most workers reach the maximum pension anyway; adequacy gains concentrate among low earners with high non-basic pay, so the measure mainly closes a revenue gap.",
      headline: "The Two-Thirds Pension reaches 73% of men but 25% of women aged 61 and over, and pays on average about 91% of the poverty line (2025)",
      journey: {
        1: { status: "revised", key: "19 schemes inventoried (€4.36bn); the question narrowed from three bundled decisions to one, dropping the ring-fenced fund" },
        2: { status: "revised", key: "Coverage 47.6% of those aged 61+ (men 72.5%, women 25.1%); average pension 91.5% of the poverty line" },
        3: { status: "revised", key: "EU-SILC cannot split basic from non-basic pay; the TRR microsimulation returns €2.65 of pension per €1 for men, €3.24 for women" },
        4: { status: "revised", key: "Full simulation on 307,625 contributor records; DiD with continuous exposure; net €0.71 of liability per €1 collected" },
        5: { status: "revised", key: "A household panel, pay-slip focus groups and employer interviews — one design per outcome; recruitment extended beyond the unions after the Council challenge" },
        6: { status: "submitted", key: "Ten-slide deck: the scheme counts basic pay only, reaches 73% of men against 25% of women aged 61+, and turns from +3.0% of GDP in 2030 to −3.4% in 2070" },
        7: { status: "revised", key: "Memo answers yes to a redesigned phase-in: median replacement rate 48.7% to 53.7%, pension credit at 84%, first €1,000 exempt, reserve ring-fenced" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "19 schemes, €4.36bn; Two-Thirds Pension €729.3m, about 3.0% of GDP (2025)" },
        { level: "output", method: "admin", status: "green", text: "63,512 pensioners against 330,614 contributors — 81% of the working-age population" },
        { level: "outcome", method: "admin", status: "green", text: "Coverage 47.6% of those aged 61+, reported by sex; 18.3% of old-age pensioners on a minimum pension" },
        { level: "output", method: "survey", status: "red", text: "EU-SILC question E1a records basic and non-basic pay as one amount, so the split cannot be identified" },
        { level: "outcome", method: "survey", status: "amber", text: "EU-SILC 2025 gives the €13,220 poverty line, but PY100G pools the scheme with other old-age benefits" },
        { level: "outcome", method: "microsim", status: "green", text: "National TRR model: €2.65 (men) and €3.24 (women) of pension per €1 of employee contribution" },
        { level: "impact", method: "microsim", status: "amber", text: "A worker on €18,000 moves from 81% to 96% of the 2065 poverty line; model workers, not microdata" },
        { level: "outcome", method: "ie", status: "amber", text: "DiD with continuous exposure, employer × year effects and a triple difference; MDE and decision rule registered in advance" },
        { level: "impact", method: "distribution", status: "amber", text: "Fiscal incidence (CEQ) designed on the lifetime simulation; awaits the EU-SILC–Class 1–FS3 linkage" },
        { level: "impact", method: "qual", status: "amber", text: "A panel of about 30 low-paid shift workers with a one-month budget diary, interviewed in 2026 and again after the 50% step in 2028 — the first direct test of A1" },
        { level: "outcome", method: "qual", status: "amber", text: "Six to eight focus groups built around example pay slips, with cognitive testing of how the pension credit is explained in the annual contribution statement" },
        { level: "output", method: "qual", status: "amber", text: "About 20 employers, payroll accountants and labour inspectors on pay that may move into cash — the A2 route no payroll record can see" }
      ],
      logbook: [
        { wk: 1, confidence: 4, moved: "Confirmed the payroll records for 2008–2025 split basic from non-basic pay by sex and employer", feedback_from: "Fellow Evidence Lead (Mgbemena)", changed: "Dropped the ring-fenced fund from the question, added results by sex and added minimum-pension recipients to 1.3" },
        { wk: 2, confidence: 4, moved: "Payroll records can measure the income shock directly; household effects and the employer response still need survey data", feedback_from: "Ministry of Finance", changed: "Reframed A3 as the net fiscal effect — present value of added liability per €1 of extra contributions" },
        { wk: 3, confidence: 4, moved: "The microsimulation shows who gains and by how much, but group sizes and household income remain untested", feedback_from: "NSO survey manager", changed: "Replaced the E1a follow-up question with linkage of EU-SILC to Class 1 and FS3 records" },
        { wk: 4, confidence: 4, moved: "The full simulation gives the net fiscal effect (€0.71 per €1), and the design can test the employer response from 2027", feedback_from: "Social partner", changed: "Redesigned the package (pension credit, €1,000 exemption, ring-fenced reserve) and added employer × year effects and a triple difference" },
        { wk: 5, confidence: 4, moved: "Held at 4: the design can now explain what the payroll records cannot — how low-paid households absorb the loss, how workers value the credit and how employers respond, including in cash — but none of that evidence exists yet and the record linkage is still the main gap", feedback_from: "Community representative", changed: "Extended recruitment beyond the unions to migrant community groups, churches and agency workers with interviewers in workers' own languages; paired the data-sharing priority with the fieldwork; added A1 by sex and the reserve's return at 3% and 5%; made the yearly pension credit an intermediate outcome of the evaluation" },
        { wk: 6, confidence: 4, moved: "Held at 4 through the presentation: the three priorities each test one assumption, but none of them has reported yet", feedback_from: "Live session — Council as Chief of Staff", changed: "Built the ten-slide deck and set the three priorities against A1, A2 and A3: the EU-SILC linkage with the qualitative panel, itemised payroll returns from 2027, and an actuarial valuation of the reserve" },
        { wk: 7, confidence: 4.5, moved: "Up from 4 after Live session 7a: modelling income replacement and poverty in retirement answered both Council questions and strengthened the adequacy case, but A1 and A2 remain untested, so it does not reach 5", feedback_from: "Council as Chief of Staff (Felix, Aitimova)", changed: "Named one decision the evidence must serve — go or pause at the 50% step in 2028 — and made replacement rates and retirement poverty headline outcomes of the actuarial valuation, so the credit rate is chosen against adequacy as well as cost" }
      ] },

    { id: "p-felix", name: "Ngozi Felix", country: "Nigeria", region: "Africa",
      organisation: "Ministry of Poverty Alleviation, Abia State", role: "Commissioner",
      focus: { anchor_scheme: "Contributory Pension Scheme (CPS) — Micro Pension Plan",
               function: "Old age; survivors",
               scheme_type: "Contributory · cash · employment-based, voluntary for informal workers",
               target_group: "Informal-sector workers saving under the Micro Pension Plan" },
      minister_question: "Should Nigeria prioritise more flexible contribution arrangements for informal-sector workers under the Contributory Pension Scheme, given what the evidence shows about sustained contributions and prospects for adequate retirement income?",
      hunch: "Flexible payment arrangements should make enrolment and regular saving easier for some informal workers, but irregular and low earnings may stop many from building adequate balances — an expectation to be tested, not an established effect.",
      headline: "5.87% of registered Micro Pension accounts were funded by December 2024 (10,155 of 172,936) — a funded-registration measure, not national coverage",
      journey: {
        1: { status: "submitted", key: "System map complete across nine functions, holding registrations, active contributors and pension recipients apart throughout" },
        2: { status: "submitted", key: "Funded-registration share 5.87%; the 30.9% female share labelled registration composition, not women's coverage" },
        3: { status: "submitted", key: "GHS-Panel Wave 5 audited: no module identifies a Micro Pension account; the India SPOT comparator models a social pension, not CPS contributions" },
        4: { status: "submitted", key: "Cluster-randomised phased offer of assisted flexible deposit services; primary outcome is a verified contribution in six of the following twelve months" },
        5: { status: "submitted", key: "Three qualitative outcomes on why registration does not become saving; recruitment taken off agent and association lists to reach home-based women" },
        6: { status: "submitted", key: "Gap map shows administrative and impact-evaluation routes as the only promising ones; priorities led by a 12-month gender-aware continuity study" },
        7: { status: "not_started", key: "" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "PRA 2014, PenCom supervision and the voluntary Micro Pension channel documented" },
        { level: "output", method: "admin", status: "green", text: "10,583,853 cumulative RSAs; 172,936 Micro Pension registrations of which 10,155 funded (2024)" },
        { level: "outcome", method: "admin", status: "red", text: "Six-of-twelve-month contribution continuity needs PFA transaction records, which are not published" },
        { level: "impact", method: "admin", status: "red", text: "Registration and asset stocks do not establish monthly pension adequacy" },
        { level: "input", method: "survey", status: "amber", text: "GHS-Panel Wave 5 §5A records accounts and saving, but cannot separate a Micro Pension RSA from any other account" },
        { level: "output", method: "survey", status: "red", text: "Income code 103 gives a household pension total with no person, source or account behind it; too few MPP cases to analyse" },
        { level: "impact", method: "microsim", status: "red", text: "The ESCAP India illustration (old-age poverty 67% to 59%) models a tax-funded social pension — it cannot simulate CPS contributions or balances" },
        { level: "output", method: "ie", status: "amber", text: "Cluster-randomised phased service offer; intention-to-treat on a verified contribution in six of twelve months, with hardship as a safeguard outcome" },
        { level: "input", method: "qual", status: "amber", text: "Confidential interviews and deposit-history timelines with funded, inactive and never-enrolled registrants in Aba and Umuahia" },
        { level: "outcome", method: "qual", status: "amber", text: "Income and expense calendars with women traders and home-based workers on what a contribution displaces — food, school fees, business cash flow" }
      ],
      logbook: [
        { wk: 1, confidence: 3, moved: "PenCom reports registrations and pension assets, but these establish neither active participation nor adequacy for informal workers", feedback_from: "Obinna Uzuegbu (Fellow Evidence Lead)", changed: "Sharpened the question around sustained contributions and adequate retirement income" },
        { wk: 2, confidence: 3, moved: "The 5.87% funded share is clearer than registration alone, but shows neither contribution frequency nor retirement adequacy", feedback_from: "Obinna Uzuegbu (Ministry of Finance)", changed: "Added a six-of-twelve-month continuity indicator and named PFA monthly transaction records as the missing evidence" },
        { wk: 3, confidence: 2, moved: "Down from 3: the India comparator shows a poverty-protection mechanism but cannot test CPS contribution continuity, and the GHS holds no identified Micro Pension group", feedback_from: "Uzuegbu, Mgbemena and Aitimova (NSO)", changed: "Named the India illustration's $365 PPP threshold, proposed the ILO C102 40%-after-30-years benchmark, and prioritised monthly PFA records, a recurring survey filter and an informal-worker booster" },
        { wk: 4, confidence: 2, moved: "The identification strategy is stronger now an extra service can be phased fairly, but linked monthly PFA data, informal-worker sampling and cost evidence are all still missing", feedback_from: "Obinna Uzuegbu (social partner)", changed: "Clarified that the lottery estimates the effect of offering the service rather than of taking it up; required pre-allocation rosters and uptake audits; kept the affordability and sequencing safeguards" },
        { wk: 5, confidence: 2, moved: "Week 5 names the behavioural evidence needed, but verified monthly PFA data remain unavailable", feedback_from: "Obinna Uzuegbu (community representative)", changed: "Mapped three qualitative outcomes, added off-list recruitment to reach home-based women and non-members, and made explaining sustained saving the priority before any reform" },
        { wk: 6, confidence: 2, moved: "Registration statistics exist; contribution histories and causal evidence on flexibility do not", feedback_from: "Live session — Council verdict pending at submission", changed: "Completed the gap map and three priorities, led by a 12-month gender-aware continuity study, with a funded-to-continuing-saving dashboard as the quick win" }
      ] },

    { id: "p-mgbemena", name: "Chioma Mgbemena", country: "Nigeria", region: "Africa",
      organisation: "NIMASA", role: "Technical Assistant",
      focus: { anchor_scheme: "Contributory Pension Scheme (CPS), Pension Reform Act 2014",
               function: "Old age, with survivors' and invalidity rights attached to the RSA",
               scheme_type: "Contributory · cash · mandatory, fully funded individual accounts",
               target_group: "Nigerian seafarers and dockworkers within the CPS" },
      minister_question: "As the Pension Reform Bill 2026 tightens remittance rules, should verified pension remittance also become a condition of NIMASA licences for maritime employers, given what we know about how non-remittance and early withdrawals reduce the retirement savings of Nigerian seafarers and dockworkers compared with other formal-sector workers?",
      hunch: "Maritime workers have lower effective coverage and smaller RSA balances than their formal-sector peers, mainly through non-remittance and gaps between contracts; without licence-linked checks and shared data, enforcement in shipping will stay weak.",
      headline: "Older persons receiving a pension: 4.8% (CPS 4.6%); labour force with a pension account: 14.6% at most (2024)",
      journey: {
        1: { status: "submitted", key: "17 schemes inventoried including state-level provision; CPS set as the anchor, with seafarers and dockworkers as the focus group" },
        2: { status: "revised", key: "Coverage 14.6% of the labour force at most, reconciled against ILOSTAT's 19.6%; average pension 88% of the minimum wage" },
        3: { status: "revised", key: "Only 48 maritime workers in NLSS 2023; the cohort model puts the maritime median at ₦23,385 against ₦63,281" },
        4: { status: "revised", key: "Randomised phase-in across 725 employers, MDE about 5.5 points, denominator moved from payroll to total crew" },
        5: { status: "revised", key: "Survivors' claims added as a qualitative outcome; recruitment taken outside union channels and the data match widened to the full NIMASA register" },
        6: { status: "submitted", key: "Gap map shows all three promising methods resting on one action — the NIMASA–PenCom data link; NIMASA capturing the RSA PIN itself added as a quick win" },
        7: { status: "submitted", key: "Memo answers yes with conditions: no unremitted months in the past twelve, checked monthly against PenCom rather than at licence renewal, phased in randomised waves" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "17 schemes inventoried; CPS holds 11.39m RSAs and ₦31.8tn in assets (August 2026)" },
        { level: "output", method: "admin", status: "amber", text: "14.6% of the labour force hold an RSA — an upper bound; PenCom publishes no industry split" },
        { level: "outcome", method: "admin", status: "green", text: "4.8% of people aged 60+ draw a pension; the average pension is 88% of the minimum wage" },
        { level: "output", method: "survey", status: "red", text: "Only 48 sampled NLSS 2023 workers fall within maritime ISIC codes — no estimate for the target group" },
        { level: "outcome", method: "survey", status: "amber", text: "10.5% of private-sector wage workers report a pension entitlement, against 88.5% in federal employment" },
        { level: "outcome", method: "microsim", status: "green", text: "Cohort model: licence-linked remittance lifts the maritime median from ₦23,385 to ₦44,010 a month" },
        { level: "impact", method: "microsim", status: "amber", text: "ESCAP simulator, Pakistan comparator: a ₦32,500 floor cuts poverty 19.6% to 8.5% at about 1.2% of GDP" },
        { level: "outcome", method: "ie", status: "amber", text: "Randomised roll-out order with Callaway–Sant'Anna for staggered adoption; MDE about 5.5 points" },
        { level: "impact", method: "distribution", status: "amber", text: "Benefit incidence by consumption decile and sex designed; needs linked NIMASA–PenCom records" },
        { level: "input", method: "qual", status: "amber", text: "Crew lists to be validated with the maritime unions, which also take seats on the steering committee" },
        { level: "output", method: "qual", status: "amber", text: "25–30 workers and four focus groups at Apapa, Tin Can and Onne, with pay slips read against RSA statements, on why deductions never arrive" },
        { level: "outcome", method: "qual", status: "amber", text: "Case histories with 12–15 widows and dependants, PFA claims officers and union welfare officers — survivors' protection, which no dataset measures" },
        { level: "impact", method: "qual", status: "amber", text: "Employers and crewing agents, stratified by size, compliance history and phase-in group, on whether licence checks push crew onto casual contracts (A3)" }
      ],
      logbook: [
        { wk: 1, confidence: 1, moved: "PenCom publishes nothing by industry and NIMASA's labour register is not linked to RSA PINs", feedback_from: "Fellow Evidence Lead (Mamo)", changed: "Nothing this week — the Council loop was left open" },
        { wk: 2, confidence: 2, moved: "National coverage and adequacy baselines now in place: 14.6%, 4.8%, average pension 88% of the minimum wage", feedback_from: "Ministry of Finance (Mamo)", changed: "Revised the licence check from renewal-only to continuous NIMASA–PenCom matching, with a verification-cost line" },
        { wk: 3, confidence: 2, moved: "The simulator answers the Committee's cost question, not the remittance question; the survey holds only 48 maritime workers", feedback_from: "NSO survey manager", changed: "Replaced the pension module with one filter question funded by dropping s4q57g–k, and added consent-based PenCom linkage" },
        { wk: 4, confidence: 2, moved: "A randomised phase-in gives a credible comparison and 725 employers detect about 5.5 points; the data link still does not exist", feedback_from: "Social partner (Mamo)", changed: "Moved the denominator from payroll to total crew with union validation, and made the casual share a co-primary safeguard outcome" },
        { wk: 5, confidence: 3, moved: "Up from 2: the qualitative design explains why remittance fails and who leaves the payroll, which neither the administrative data nor the Week 4 DiD can show", feedback_from: "Community representative (Mamo)", changed: "Added recruitment outside union channels through community and religious groups, RSA balance checks with PenCom as a return to participants, survivors as a qualitative outcome, and widened the data match from crew lists to the full NIMASA register, flagging daily-paid labourers on no list as a remaining gap" },
        { wk: 6, confidence: 3, moved: "Held at 3: putting the chapters side by side showed the three most promising methods all depend on one action, the NIMASA–PenCom data link, so the path is clear even though the evidence is not in hand", feedback_from: "Live session — Council as Chief of Staff", changed: "Synthesised Chapters 1–5 into the gap map, assessment and three priorities, and added NIMASA's own capture of the RSA PIN in seafarer registration and crew-list filing as a low-cost quick win" },
        { wk: 7, confidence: 3, moved: "Unchanged at 3, up from 1 in Week 1; it will rise only once NIMASA and PenCom records are actually linked", feedback_from: "Council as Chief of Staff", changed: "Delivered the memo: yes with conditions — monthly matching rather than renewal-only checks, randomised waves so that within two years the Minister can see whether remittance rises without crew being pushed into casual work" }
      ] },

    { id: "p-okoh", name: "Nneka Esther Okoh", country: "Nigeria", region: "Africa",
      organisation: "World Bank", role: "Consultant Economist (STC)" },

    { id: "p-uzuegbu", name: "Obinna Uzuegbu", country: "Nigeria", region: "Africa",
      organisation: "Ministry of Poverty Alleviation, Abia State", role: "Social Policy Officer",
      focus: { anchor_scheme: "Household Uplifting Programme – Conditional Cash Transfers (HUP-CCT), NASSP",
               function: "General social assistance / poverty reduction",
               scheme_type: "Non-contributory · cash · poverty-targeted, with a conditional top-up",
               target_group: "Poor and vulnerable households selected through the National Social Register" },
      minister_question: "Should Nigeria prioritise making HUP-CCT payments regular and predictable over increasing transfer amounts or expanding coverage, based on their potential effects on food security and household consumption among enrolled poor households over 12 months?",
      hunch: "Predictable transfers should help households plan food and essential purchases and rely less on short-term borrowing, but higher amounts or wider coverage may also improve welfare — the available evidence may not settle which option does most.",
      headline: "About 1.94 million HUP-CCT beneficiary households (2022), roughly 4.75% of national households — a household ratio, not SDG 1.3.1 coverage",
      journey: {
        1: { status: "submitted", key: "System map and stakeholder table complete across nine functions, with informal credit providers added after Council feedback" },
        2: { status: "submitted", key: "Adequacy about 5.2% of the CPI-adjusted household poverty threshold; ₦40.1bn recorded as transfers plus direct costs" },
        3: { status: "submitted", key: "NLSS §12A names the programme and asks about the last payment; the World Bank scale-up model costs about ₦157,000 per additional poverty exit" },
        4: { status: "submitted", key: "Difference-in-differences on a payment-reliability upgrade, with 30-day food insecurity as the primary outcome and no entitlement withheld" },
        5: { status: "submitted", key: "Three qualitative outcomes on food, borrowing and control of the cash; recruitment extended to registered-but-unpaid and never-registered households" },
        6: { status: "submitted", key: "Priorities led by an independent 12-month payment-to-welfare study, with a monthly exception dashboard of scheduled, settled and failed payments as the quick win" },
        7: { status: "submitted", key: "Memo stays provisional: fix what stops authorised transfers reaching households, but a verified payment trail is needed before ranking reliability against size or reach" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "Six schemes inventoried; ₦40.1bn recorded as transfers plus direct costs, not programme expenditure" },
        { level: "output", method: "admin", status: "green", text: "About 1.94m beneficiary households (2022), roughly 4.75% of an estimated 40.82m households" },
        { level: "outcome", method: "admin", status: "amber", text: "₦5,000 a month is about 5.2% of the CPI-adjusted household poverty threshold; the sex row is left blank" },
        { level: "impact", method: "admin", status: "red", text: "Payment timeliness and completeness are not recorded, so regularity cannot yet be measured" },
        { level: "output", method: "survey", status: "green", text: "NLSS 2018/19 §12A names 'Beta Don Come' and asks the month, amount and whether the last payment came on the expected day" },
        { level: "outcome", method: "survey", status: "amber", text: "§12A Q24–25 record what the last grant was spent on — self-reported use, not a measured consumption or food-security effect" },
        { level: "impact", method: "microsim", status: "amber", text: "World Bank scale-up on NLSS: ₦5,000 lifts about 4.4m people out of poverty, ₦10,000 about 8.7m — perfect targeting, no delay, benefit size not timing" },
        { level: "outcome", method: "ie", status: "amber", text: "DiD on a payment-reliability upgrade against later-upgrade areas; exploratory unless two pre-upgrade food-security measurements show parallel trends" },
        { level: "outcome", method: "qual", status: "amber", text: "Spending calendars around recent payment cycles on which purchases are postponed and who eats less when a transfer is late or partial" },
        { level: "impact", method: "qual", status: "amber", text: "Payment-journey mapping with recipients, registered non-recipients and excluded households on collection costs, informal fees and who controls the cash" }
      ],
      logbook: [
        { wk: 1, confidence: 3, moved: "Published programme information supports a starting assessment, but evidence on payment timing against amounts or coverage is limited", feedback_from: "Habambi Philemon Habambi (Fellow Evidence Lead)", changed: "Reframed the question as a choice among payment regularity, transfer size and coverage over a 12-month horizon" },
        { wk: 2, confidence: 3, moved: "2022 beneficiary totals and the ₦5,000 entitlement establish scale and design, but not delivery compliance or household benefit", feedback_from: "Ngozi Blessing Felix (Ministry of Finance)", changed: "Specified the on-time and in-full payment indicator and set the three options against a single 12-month budget" },
        { wk: 3, confidence: 3, moved: "The NLSS holds more HUP-specific data than expected and last-payment reporting can be examined, but delivery compliance for every scheduled cycle cannot be inferred", feedback_from: "Felix and Aitimova (NSO)", changed: "Audited §12A Q17–20, corrected the marginal cost reading to about ₦157,000 per additional poverty exit, and moved to cycle-level administrative linkage with a 200-household pilot" },
        { wk: 4, confidence: 3, moved: "A prospective DiD is possible only if a planned upgrade and credible comparison areas exist, so causal confidence holds at 3", feedback_from: "Ngozi Blessing Felix (social partner)", changed: "Added pre-upgrade food-security measurements rather than relying on payment records alone, explicit parallel-trend and placebo checks, and a rule to make no causal claim if they fail" },
        { wk: 5, confidence: 3, moved: "Week 3 changed the most — a higher transfer can be simulated but not compared with predictable payment; Week 5 supplies the missing mechanism", feedback_from: "Ngozi Blessing Felix (community representative)", changed: "Defined three outcomes, sampled beyond the registers to reach excluded and homebound households, added payment-journey methods and made the payment audit the Week 6 priority" },
        { wk: 6, confidence: 3, moved: "Published transfer scenarios clarify what benefit size might do; actual delivery and causal welfare effects remain untested", feedback_from: "Live session — Council verdict pending at submission", changed: "Completed the gap map and three priorities, led by an independent payment-to-welfare study with a monthly exception dashboard and independent village outreach as quick wins" },
        { wk: 7, confidence: 3, moved: "Unchanged at 3 after the Council: the discussion improved the plan but did not close the welfare evidence gap", feedback_from: "Council as Chief of Staff", changed: "Delivered the memo: correct the delivery failures first, but say plainly that neither simulated gains from a larger grant nor documented delays settle which option does most, so a verified payment trail and independent household evidence come before ranking them" }
      ] },

    { id: "p-habambi", name: "Habambi Philemon Habambi", country: "Tanzania", region: "Africa",
      organisation: "Women and Social Protection (WSP) Tanzania", role: "Researcher & Programme Officer",
      focus: { anchor_scheme: "Productive Social Safety Net (PSSN II/III), Tanzania Social Action Fund",
               function: "General social assistance",
               scheme_type: "Non-contributory · cash, public works and livelihoods · targeted",
               target_group: "Extremely poor and food-insecure households, especially labour-constrained ones" },
      minister_question: "What is the impact of the PSSN cash transfers and public works on household poverty and consumption in Tanzania Mainland?",
      hunch: "Significant short-term improvements in food security and school attendance, but more mixed results on sustainable graduation out of poverty without stronger complementary economic inclusion packages.",
      headline: "",
      journey: {
        1: { status: "submitted", key: "All nine functions mapped; targeting sequence set out — geographic, then community-based, then proxy means test" },
        2: { status: "not_started", key: "" },
        3: { status: "draft", key: "HBS 2017–18 audited to question level (22E.01–22E.11); 'last payment only' identified as the limit on transfer intensity" },
        4: { status: "not_started", key: "" },
        5: { status: "not_started", key: "" },
        6: { status: "not_started", key: "" },
        7: { status: "not_started", key: "" }
      },
      cells: [
        { level: "input", method: "admin", status: "green", text: "Nine functions mapped; PSSN targeting sequence and the recent fall in household numbers under PSSN III recorded" },
        { level: "output", method: "admin", status: "red", text: "No SSI inventory submitted, so Chapter 2 has no scheme-level numerator to build on" },
        { level: "output", method: "survey", status: "green", text: "HBS 2017–18 items 22E.01, .03–.04, .06 and .08 identify PSSN receipt and public works wages" },
        { level: "outcome", method: "survey", status: "amber", text: "22E.04 records the last payment only, so transfer intensity over the year cannot be measured" }
      ],
      logbook: [
        { wk: 1, confidence: 4, moved: "TASAF administrative reports and Transfer Project baseline evaluation data give a clear empirical foundation", feedback_from: "Programme reports (Council entry not completed)", changed: "Mapped all nine functions and set out the PSSN targeting sequence and financing structure" }
      ] }
  ],

  // Illustrative journey + confidence for the Amrosea worked example (its
  // Evidence Map, schemes and indicators come from data/samples.js). This is a
  // teaching dataset, clearly labelled, not a real submission.
  example: {
    focus: { anchor_scheme: "Child allowance 0–10 (sc-child)", function: "Children & family",
             scheme_type: "Non-contributory · cash", target_group: "Children aged 0–10" },
    minister_question: "Is the child allowance reaching poor children, and does it reduce child poverty?",
    hunch: "Coverage is broad but adequacy and targeting are the open questions.",
    headline: "At least one benefit reaches 77.1% of the population (SDG 1.3.1, 2023)",
    journey: {
      1: { status: "revised", key: "17 schemes inventoried; child allowance set as the anchor" },
      2: { status: "revised", key: "Coverage 66% of children; pension adequacy 45% of average wage" },
      3: { status: "submitted", key: "AHIS scans partial on amounts; microsim shows −3pp child poverty" },
      4: { status: "draft", key: "RD design proposed; 38% of benefits reach the poorest quintile" },
      5: { status: "draft", key: "Focus groups on cash use drafted; top-three actions shortlisted" },
      6: { status: "not_started", key: "" },
      7: { status: "not_started", key: "" }
    },
    logbook: [
      { wk: 1, confidence: 2, moved: "Admin data can't see non-beneficiaries", feedback_from: "Fellow Evidence Lead", changed: "Sharpened the Minister's Question" },
      { wk: 2, confidence: 3, moved: "Coverage & adequacy computed from SSI", feedback_from: "Ministry of Finance", changed: "Added adequacy benchmark and assumptions" },
      { wk: 3, confidence: 4, moved: "Microsimulation gave a credible poverty effect", feedback_from: "NSO", changed: "Logged a survey gap on benefit amounts" },
      { wk: 4, confidence: 4, moved: "Benefit incidence showed progressivity", feedback_from: "Development partner", changed: "Chose an RD design for the next step" }
    ]
  }
};
