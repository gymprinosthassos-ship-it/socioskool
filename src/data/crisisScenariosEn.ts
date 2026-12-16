import type { CrisisMeterMeta, CrisisScenario } from '../types/crisisSim';
import { EXTENDED_CRISIS_SCENARIOS_EN } from './crisisScenariosExtendedEn';

export const CRISIS_METERS_META_EN: CrisisMeterMeta[] = [
  {
    id: 'safety',
    label: 'Safety',
    emoji: '🛡️',
    description: 'Sense of protection and calm across the school environment',
  },
  {
    id: 'rights',
    label: 'Rights',
    emoji: '⚖️',
    description: 'Privacy, personal data protection & fair due process',
  },
  {
    id: 'trust',
    label: 'Trust',
    emoji: '🤝',
    description: 'Cooperation among students, educators & families',
  },
  {
    id: 'budget',
    label: 'Budget',
    emoji: '💶',
    description: 'Available school and municipal resources for needs & actions',
  },
];

export const FLAGSHIP_CRISIS_SCENARIO_EN: CrisisScenario = {
  id: 'cameras-ai-school',
  title: 'Cameras & AI at School',
  subtitle: '5-Round Crisis Simulator • Safety, Rights & Democracy in Practice',
  roleTitle: 'Student Council Representative on the Emergency School Board',
  briefing:
    'Following three nighttime vandalism incidents and a courtyard fight, the School Committee proposes installing "smart" AI surveillance cameras in hallways and the schoolyard. Every decision over the next 5 rounds carries a real cost — there is no magic, consequence-free shortcut.',
  axisId: 'AXIS-3',
  axisLabel: 'Axis 3 • Rights & Citizenship',
  moduleIds: ['MOD-07'],
  moduleLabel: 'Unit 7: Human Rights & Responsibilities',
  skills: [
    'Data Privacy (GDPR)',
    'Proportionality & Rule of Law',
    'Democratic Mediation',
  ],
  trophy: {
    id: 'trophy-cameras-ai',
    title: 'Privacy Guardian',
    icon: '🛡️',
    color: 'from-emerald-500 to-teal-600',
  },
  initialMeters: {
    safety: 55,
    rights: 55,
    trust: 55,
    budget: 55,
  },
  turns: [
    {
      id: 'turn-1',
      roundNumber: 1,
      title: 'Round 1: The "Smart AI Cameras" Proposal',
      situation:
        'The Parents’ Association is pressing for an immediate fix. A private vendor offers AI cameras that scan faces and "flag suspicious behavior" in real time, costing 35% of the school’s annual operating fund.',
      choices: [
        {
          id: 't1-full-ai',
          label: 'Full AI camera network everywhere on campus',
          summary: 'Install cameras in the yard, entrances, and corridors for instant incident detection.',
          effects: { safety: 20, rights: -22, trust: -14, budget: -20 },
          consequence:
            'Vandalism stops within the first week, yet students feel constantly watched during every break and the fund runs dry for field trips.',
          institutionalNote:
            'Constitutional Privacy (Art. 9A GR) & GDPR: Continuous biometric monitoring of minors in school spaces violates the principle of proportionality.',
        },
        {
          id: 't1-perimeter-48h',
          label: 'Perimeter cameras at exterior gates only (after-hours, 48h auto-delete)',
          summary: 'Targeted nighttime security plus courtyard lighting without facial recognition.',
          effects: { safety: 10, rights: -4, trust: 6, budget: -10 },
          consequence:
            'Nighttime damage drops sharply and parents see responsible action, though some still demand stricter monitoring during school breaks.',
          institutionalNote:
            'Data Protection Authority (Directive 1/2011): School cameras are permitted only along exterior perimeters and strictly outside teaching hours.',
        },
        {
          id: 't1-mediation',
          label: 'No cameras — Student Peer Mediation Teams & staff yard duty',
          summary: 'Invest in prevention, classroom dialogue, and stronger educator presence.',
          effects: { safety: -8, rights: 15, trust: 14, budget: 8 },
          consequence:
            'The budget stays intact and students appreciate being trusted, but on Friday a wall is defaced again and pressure escalates.',
          institutionalNote:
            'UN Convention on the Rights of the Child (Art. 12 & 16): Safeguarding student privacy while upholding active student participation.',
        },
      ],
    },
    {
      id: 'turn-2',
      roundNumber: 2,
      title: 'Round 2: Viral Courtyard Video on Social Media',
      situation:
        'Two weeks later, a smartphone clip of a courtyard argument filmed by a student goes viral on TikTok, publicly exposing a 13-year-old. Outrage sweeps the community.',
      choices: [
        {
          id: 't2-lockboxes',
          label: 'Mandatory morning phone lockboxes & bag checks on suspicion',
          summary: 'Strict entrance collection and bag searches whenever a violation is suspected.',
          effects: { safety: 14, rights: -16, trust: -12, budget: -8 },
          consequence:
            'No one films in the yard anymore, but anger erupts over bag searches and many parents complain they cannot reach their children.',
          institutionalNote:
            'Constitutional Privacy & Communications (Art. 9 & 19 GR) / ECHR Art. 8: Personal searches and seizures require strict legal grounds and proportionality.',
        },
        {
          id: 't2-code-dpa',
          label: 'Digital Respect Charter + urgent takedown notice & victim support',
          summary: 'Students co-design anti-harassment rules while staff initiate lawful platform removal.',
          effects: { safety: 6, rights: 14, trust: 14, budget: -6 },
          consequence:
            'The clip is removed through legal channels and the school rallies around the targeted student, though some demanded punitive expulsions.',
          institutionalNote:
            'GDPR & Civic Education (Unit 7): Combating cyberbullying pairs legal protection of personal image with active citizenship education.',
        },
        {
          id: 't2-expulsion',
          label: 'Automatic 5-day suspension for anyone holding a phone, no hearing',
          summary: 'Swift exemplary punishment meant to deter everyone else.',
          effects: { safety: 10, rights: -18, trust: -14, budget: 0 },
          consequence:
            'Silence falls out of fear, yet a student calling for medical help is wrongly suspended — trust in school leadership collapses.',
          institutionalNote:
            'Right to a Prior Hearing (Art. 20 GR / ECHR Art. 6): Every individual must be heard before any adverse disciplinary sanction is imposed.',
        },
      ],
    },
    {
      id: 'turn-3',
      roundNumber: 3,
      title: 'Round 3: The Fine Print & the €15,000 Tech Grant',
      situation:
        'A tech firm offers €15,000 worth of free computer lab hardware — with one fine-print clause: it keeps anonymized camera footage from campus to "train its AI models."',
      choices: [
        {
          id: 't3-accept-grant',
          label: 'Accept the sponsorship — the IT lab desperately needs computers',
          summary: 'Sign the contract with a pledge that "student names will not appear."',
          effects: { safety: 4, rights: -24, trust: -16, budget: 26 },
          consequence:
            'The school gets 20 new PCs, but local media reveal that students’ faces are feeding a private AI. The Children’s Ombudsman opens an inquiry.',
          institutionalNote:
            'GDPR Art. 8 (Consent & Minors): Children’s biometric and behavioral data cannot be traded for equipment, even under dubious "anonymization" claims.',
        },
        {
          id: 't3-reject-municipality',
          label: 'Reject the clause & apply publicly for Municipal funding',
          summary: 'Inform parents transparently and demand public infrastructure funds from the City.',
          effects: { safety: 0, rights: 18, trust: 14, budget: -6 },
          consequence:
            'You lose the fast-track grant and the lab upgrade is delayed, yet the school’s principled stance wins praise and the Municipality pledges phased funding.',
          institutionalNote:
            'Local Government Accountability (Greek Constitution Art. 102): Municipalities bear statutory duty for school equipment and maintenance.',
        },
        {
          id: 't3-referendum',
          label: 'School-wide parent & student referendum: "Computers or Privacy?"',
          summary: 'Let a majority ballot on Monday decide the contract.',
          effects: { safety: 0, rights: -12, trust: 6, budget: 10 },
          consequence:
            'Turnout is massive, yet legal experts warn that a majority vote cannot waive the fundamental privacy rights of a minority.',
          institutionalNote:
            'Constitutional Democracy & Rule of Law: Democracy is more than majority rule — fundamental rights cannot be voted away by ballot.',
        },
      ],
    },
    {
      id: 'turn-4',
      roundNumber: 4,
      title: 'Round 4: False Alarm & Unfair Targeting',
      situation:
        'One morning, an automated report and a witness tip point to an 8th-grade student for lab damage. He denies everything, insisting he arrived at school late.',
      choices: [
        {
          id: 't4-presumption',
          label: 'Uphold the presumption of innocence — review all evidence openly',
          summary: 'No sanction until witnesses, attendance logs, and objective records are checked.',
          effects: { safety: -4, rights: 18, trust: 16, budget: 0 },
          consequence:
            'The automated/rushed match turns out to be wrong due to a similar jacket. A grave injustice is prevented and community trust soars.',
          institutionalNote:
            'ECHR Art. 6 (Fair Trial): The presumption of innocence and fair examination of evidence are the bedrock of justice.',
        },
        {
          id: 't4-precautionary',
          label: 'Precautionary 2-day suspension "until things clear up"',
          summary: 'Calm tensions immediately and show decisive authority.',
          effects: { safety: 10, rights: -20, trust: -16, budget: 0 },
          consequence:
            'The real culprit is found the next day, but the innocent student is already stigmatized. His parents file a formal complaint.',
          institutionalNote:
            'Principle of Legality & Due Process: Punishing before proof destroys adolescents’ faith in fairness and the rule of law.',
        },
        {
          id: 't4-quiet-mediation',
          label: 'Confidential counselor meeting & 48-hour evidence review',
          summary: 'Discreet handling with zero public exposure and no premature penalty.',
          effects: { safety: 4, rights: 10, trust: 8, budget: -4 },
          consequence:
            'Tensions cool quietly, the error is corrected discreetly, and the student is shielded from gossip, though counselors spend extra hours.',
          institutionalNote:
            'Restorative & Pedagogical Safeguarding: Protecting a minor’s dignity and personality from public shaming.',
        },
      ],
    },
    {
      id: 'turn-5',
      roundNumber: 5,
      title: 'Round 5: Final Vote at the Municipal Council',
      situation:
        'It is time for the final vote on the Municipal School Safety Charter. Your recommendation will set the governance model for the entire academic year.',
      choices: [
        {
          id: 't5-permanent-surveillance',
          label: 'Permanent electronic surveillance & strict zero-tolerance code',
          summary: 'Prioritize total control with recurring annual maintenance costs.',
          effects: { safety: 16, rights: -18, trust: -14, budget: -14 },
          consequence:
            'The Council passes the strict charter. Campuses grow quiet yet cold, marked by ongoing disputes over privacy.',
          institutionalNote:
            'Separation of Powers & Judicial Review: The Ombudsman warns the charter will likely be struck down by administrative courts.',
        },
        {
          id: 't5-civic-charter',
          label: 'Democratic Charter: Ban AI surveillance + Student-Parent Oversight Board',
          summary: 'Institutional data protection, peer mediation, and annual public accountability.',
          effects: { safety: 4, rights: 20, trust: 18, budget: -4 },
          consequence:
            'Backed by an overwhelming majority, students become co-stewards of campus safety. Success depends on sustained active participation.',
          institutionalNote:
            'Council of Europe RFCDC & Participatory Governance: Accountability turns students from "subjects of control" into active democratic citizens.',
        },
        {
          id: 't5-audited-pilot',
          label: '6-month balanced pilot audited by an independent review panel',
          summary: 'Perimeter lighting/night-only gates, prevention workshops & mandatory sunset clause.',
          effects: { safety: 10, rights: 8, trust: 10, budget: -8 },
          consequence:
            'A pragmatic pact that addresses safety concerns, respects GDPR boundaries, and gives every stakeholder a voice in the review.',
          institutionalNote:
            'Proportionality & Sunset Clauses: Time-bound measures under independent oversight represent democratic best practice.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'deb-1',
      rfcdcCompetence: 'Respect for Human Rights & the Rule of Law (RFCDC)',
      question:
        'Where does legitimate care for school safety end, and where does privacy infringement begin? Which legal safeguard or principle was hardest to balance?',
    },
    {
      id: 'deb-2',
      rfcdcCompetence: 'Critical Understanding & Dilemma Analysis (RFCDC)',
      question:
        'If 80% of the school voted to sell hallway camera footage in exchange for new computers, would that decision be democratically legitimate? Why or why not?',
    },
    {
      id: 'deb-3',
      rfcdcCompetence: 'Democratic Participation, Cooperation & Accountability (RFCDC)',
      question:
        'What concrete change would you propose to our real school rules to reduce conflict without sacrificing mutual trust?',
    },
  ],
};

export const YOUTH_BUDGET_SCENARIO_EN: CrisisScenario = {
  id: 'youth-budget-50k',
  title: 'The €50,000 Youth Municipal Budget',
  subtitle: '5-Round Crisis Simulator • Local Governance, Equity & Public Funds',
  roleTitle: 'Member of the Youth Municipal Council',
  briefing:
    'For the first time, the Municipality allocates €50,000 to a Youth Participatory Budget, and the Youth Council must decide how to spend it. Balancing popular projects, urgent disability accessibility needs, unexpected infrastructure breakdowns, and procurement transparency complaints, every decision tests equity, accountability, and fiscal responsibility.',
  axisId: 'AXIS-3',
  axisLabel: 'Axis 3 • Rights & Citizenship',
  moduleIds: ['MOD-09'],
  moduleLabel: 'Unit 9: Local Governance & Volunteering',
  skills: [
    'Participatory Budgeting',
    'Social Equity & Inclusion',
    'Transparent Resource Management',
  ],
  trophy: {
    id: 'trophy-youth-budget',
    title: 'Civic Budget Architect',
    icon: '🏛️',
    color: 'from-amber-500 to-orange-600',
  },
  initialMeters: {
    safety: 55,
    rights: 55,
    trust: 55,
    budget: 55,
  },
  turns: [
    {
      id: 'yb-turn-1',
      roundNumber: 1,
      title: 'Round 1: The First Allocation Dilemma',
      situation:
        'In the online student vote, a central Skatepark won 58% of ballots. However, representatives of students with disabilities and low-income families urge funding school accessibility ramps/elevators and free tutoring instead.',
      choices: [
        {
          id: 'yb-t1-skatepark',
          label: 'Allocate all €50,000 to the majority-voted Skatepark',
          summary: 'Follow the ballot outcome strictly with zero adjustments.',
          effects: { safety: 4, rights: -16, trust: -6, budget: -18 },
          consequence:
            'Skaters celebrate, but students with mobility impairments protest ongoing exclusion from their own schools and the budget empties early.',
          institutionalNote:
            'Equality & Social State Safeguards (Art. 4 & 21 GR Constitution): Democracy protects equal access and vulnerable groups, not only raw numerical majorities.',
        },
        {
          id: 'yb-t1-accessibility',
          label: 'Prioritize accessibility ramps & support for vulnerable students',
          summary: 'Redirect the main grant toward equal access and campus safety.',
          effects: { safety: 12, rights: 18, trust: -4, budget: -14 },
          consequence:
            'Schools become safe and accessible for everyone, though many youth who voted for the Skatepark feel their ballot was ignored.',
          institutionalNote:
            'UN CRPD & Constitutional Disability Rights (Art. 21(6) GR): Public policy must guarantee autonomy and equal community participation for persons with disabilities.',
        },
        {
          id: 'yb-t1-split-three',
          label: 'Split the €50,000 across 3 smaller projects (ramps, court, lending library)',
          summary: 'Compromise package so every constituency receives tangible investment.',
          effects: { safety: 6, rights: 8, trust: 12, budget: -10 },
          consequence:
            'No group gets 100% of its wish list, yet neighborhood tensions ease and a modest reserve remains for emergencies.',
          institutionalNote:
            'Participatory Municipal Budgeting: Local governance seeks equitable coverage of diverse community needs within finite funds.',
        },
      ],
    },
    {
      id: 'yb-turn-2',
      roundNumber: 2,
      title: 'Round 2: Mid-Winter Heating Breakdown at High School #2',
      situation:
        'Mid-winter, the main boiler at High School #2 breaks down. Emergency repairs cost €18,000 immediately — otherwise students will sit in coats for weeks.',
      choices: [
        {
          id: 'yb-t2-cut-youth',
          label: 'Freeze & cut youth projects to pay for the urgent repair',
          summary: 'Transfer €18,000 to the boiler today without raising local taxes.',
          effects: { safety: 16, rights: 4, trust: -12, budget: -8 },
          consequence:
            'Classrooms are warm within 48 hours, but youth groups are furious that young people once again pay for core municipal maintenance.',
          institutionalNote:
            'Municipal Responsibility (Art. 102 GR Constitution): Local authorities hold primary statutory duty to maintain school buildings out of regular budgets.',
        },
        {
          id: 'yb-t2-emergency-fees',
          label: 'Issue an emergency local loan / hike municipal utility fees',
          summary: 'Protect all youth projects and cover the breakdown via resident contributions.',
          effects: { safety: 12, rights: -4, trust: -14, budget: 14 },
          consequence:
            'The youth program survives and the boiler is fixed, but families across town protest the unexpected fee hike.',
          institutionalNote:
            'Fiscal Autonomy & Fairness (Art. 102 GR): Imposing local charges requires strict justification and social equity.',
        },
        {
          id: 'yb-t2-espa-bridge',
          label: 'Apply for EU cohesion co-funding & install temporary heaters',
          summary: 'Secure external funds while waiting 3 weeks for the permanent replacement.',
          effects: { safety: -8, rights: 8, trust: 10, budget: 8 },
          consequence:
            'The Municipality saves money and keeps youth projects intact, though classrooms run cold-marginal for three weeks and parents grumble.',
          institutionalNote:
            'EU Funding & Local Sustainability: Tapping European regional grants strengthens municipal capacity at the cost of administrative lead time.',
        },
      ],
    },
    {
      id: 'yb-turn-3',
      roundNumber: 3,
      title: 'Round 3: Allegation of a "Tailor-Made" Tender',
      situation:
        'A local newspaper reports that the procurement tender for project equipment contains technical specs matching only one vendor — owned by a councilor’s relative.',
      choices: [
        {
          id: 'yb-t3-cancel-republish',
          label: 'Cancel immediately & republish an open, transparent tender',
          summary: 'Publish neutral criteria on the open transparency portal with a 30-day timeline.',
          effects: { safety: -4, rights: 18, trust: 20, budget: -12 },
          consequence:
            'Delivery is delayed by a month with extra administrative cost, yet the public applauds the clear stand against corruption.',
          institutionalNote:
            'Public Procurement Transparency (Diavgeia Open Portal / Equal Treatment): Public tenders must guarantee fair competition without favoritism.',
        },
        {
          id: 'yb-t3-continue-fast',
          label: 'Proceed anyway so the deadline is not missed',
          summary: '"Signatures are already in place" — prioritize fast delivery.',
          effects: { safety: 6, rights: -20, trust: -22, budget: 10 },
          consequence:
            'The project finishes quickly and cheaply, but citizens call it rigged and the Audit Authority opens a formal investigation.',
          institutionalNote:
            'Rule of Law & Public Interest: Administrative speed never legitimizes opaque procurement that erodes institutional trust.',
        },
        {
          id: 'yb-t3-independent-audit',
          label: 'Suspend briefly & assign review to an independent audit panel',
          summary: 'External engineers and student observers audit the technical specifications.',
          effects: { safety: 0, rights: 12, trust: 14, budget: -6 },
          consequence:
            'The independent panel strips two biased clauses and salvages the tender with only a 10-day delay.',
          institutionalNote:
            'Institutional Checks & Balances: Independent oversight prevents abuse of office at the municipal level.',
        },
      ],
    },
    {
      id: 'yb-turn-4',
      roundNumber: 4,
      title: 'Round 4: Protests from an Outer Neighborhood Left Behind',
      situation:
        'Students and residents from the town’s smallest outlying district rally outside City Hall: "Because we have fewer residents, we never win popular votes. We stay without street lighting or a park every year!"',
      choices: [
        {
          id: 'yb-t4-reallocate',
          label: 'Reallocate 15% of funds immediately for street lighting in the district',
          summary: 'Trim central projects to address the inequity this year.',
          effects: { safety: 12, rights: 14, trust: 8, budget: -12 },
          consequence:
            'The outlying district gets a safe lit pathway, though central-district youth groups grumble about the trim.',
          institutionalNote:
            'Substantive Equality (Art. 4 & 21 GR / CoE Local Equity): Fair governance requires positive action for underserved districts.',
        },
        {
          id: 'yb-t4-defend-majority',
          label: 'Defend the majority vote with zero changes',
          summary: '"Everyone had an equal vote; rules cannot change mid-game."',
          effects: { safety: -8, rights: -14, trust: -16, budget: 8 },
          consequence:
            'The ledger stays tidy, but the outer district feels treated like second-class citizens and withdraws from civic dialogue.',
          institutionalNote:
            'Social Cohesion: Pure majoritarianism without minority safeguards deepens geographic and social inequalities.',
        },
        {
          id: 'yb-t4-participatory-next',
          label: 'Guarantee neighborhood quotas & co-design from next cycle',
          summary: 'Small immediate lighting fix plus a binding fair-representation rule going forward.',
          effects: { safety: 6, rights: 12, trust: 16, budget: -6 },
          consequence:
            'Protesters become co-organizers of the next participatory cycle, turning anger into constructive civic energy.',
          institutionalNote:
            'Participatory Democracy & Local Safeguards: Institutionalized equitable representation strengthens long-term democratic legitimacy.',
        },
      ],
    },
    {
      id: 'yb-turn-5',
      roundNumber: 5,
      title: 'Round 5: Public Accountability Report in the Town Square',
      situation:
        'The budget cycle is wrapping up. You must decide how to account for every euro of the €50,000 before students and residents.',
      choices: [
        {
          id: 'yb-t5-open-platform',
          label: 'Open digital dashboard tracking every euro + citizen Q&A',
          summary: 'Publish invoices, metrics, and an open public feedback portal.',
          effects: { safety: 4, rights: 18, trust: 20, budget: -8 },
          consequence:
            'Building the portal takes time and funds, yet it sets a gold standard for local transparency praised by parents and students alike.',
          institutionalNote:
            'Open Governance & Accountability: Publishing every public expenditure empowers citizens as active watchdogs.',
        },
        {
          id: 'yb-t5-formal-notice',
          label: 'Formal one-page summary notice on the Municipality website',
          summary: 'Minimal cost, rapid sign-off without open debate.',
          effects: { safety: 0, rights: -10, trust: -14, budget: 10 },
          consequence:
            'Money is saved, but questions go unanswered and rumors of mismanagement spread online.',
          institutionalNote:
            'Democratic Accountability: Formal compliance without genuine dialogue weakens citizen trust.',
        },
        {
          id: 'yb-t5-townhall-students',
          label: 'Live Town Hall accountability assembly in the square',
          summary: '90-minute open Q&A with students, neighborhoods, and published audit notes.',
          effects: { safety: 6, rights: 12, trust: 16, budget: -4 },
          consequence:
            'Tough criticism is voiced face-to-face, yet the public sees honesty and shapes concrete improvements for next year.',
          institutionalNote:
            'Deliberative Democracy (RFCDC): Live public accountability fosters a culture of mutual trust and shared civic responsibility.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'yb-deb-1',
      rfcdcCompetence: 'Justice, Equality & Social Solidarity (RFCDC)',
      question:
        'When can a decision backed by 58% of voters still violate the principle of equality? How should democracies balance majority rule with minority rights?',
    },
    {
      id: 'yb-deb-2',
      rfcdcCompetence: 'Transparency, Accountability & Critical Attitude (RFCDC)',
      question:
        'Why is delaying a public project for transparency often preferable to rushing delivery under a cloud of favoritism? What is the cost of each choice?',
    },
    {
      id: 'yb-deb-3',
      rfcdcCompetence: 'Active Participation in Local Governance (RFCDC)',
      question:
        'If our city handed students €50,000 tomorrow, what allocation and audit rules would you build from day one so no neighborhood is left out?',
    },
  ],
};

export const VIRAL_DEEPFAKE_SCENARIO_EN: CrisisScenario = {
  id: 'viral-deepfake-elections',
  title: 'Viral Deepfake Before Elections',
  subtitle: '5-Round Crisis Simulator • Free Speech, Fact-Checking & Democracy',
  roleTitle: 'Member of the School Digital Literacy & Newspaper Team',
  briefing:
    'Forty-eight hours before Student Council elections, a hyper-realistic AI video (deepfake) appears to show the leading candidate mocking her classmates. The clip sweeps across group chats, sparking outrage, demands for censorship, and bitter polarization. You must defend both truth and human dignity alongside freedom of expression.',
  axisId: 'AXIS-3',
  axisLabel: 'Axis 3 • Rights & Citizenship',
  moduleIds: ['MOD-08'],
  moduleLabel: 'Unit 8: Elections, Parties & Participation',
  skills: [
    'Media Literacy & Fact-Checking',
    'Electoral Integrity',
    'Presumption of Innocence',
  ],
  trophy: {
    id: 'trophy-deepfake-elections',
    title: 'Electoral Integrity Sentinel',
    icon: '🗳️',
    color: 'from-sky-500 to-blue-600',
  },
  initialMeters: {
    safety: 55,
    rights: 55,
    trust: 55,
    budget: 55,
  },
  turns: [
    {
      id: 'df-turn-1',
      roundNumber: 1,
      title: 'Round 1: The Clip Splitting Campus 48 Hours Before Polls',
      situation:
        'The school newspaper is flooded with demands to publish a statement immediately on the viral clip. You have not yet verified whether the recording is authentic or AI-generated.',
      choices: [
        {
          id: 'df-t1-repost-question',
          label: 'Repost immediately with the headline "What’s Happening? — Weigh In!"',
          summary: 'React fast so nobody accuses the paper of burying the story.',
          effects: { safety: -14, rights: -18, trust: -14, budget: 6 },
          consequence:
            'Traffic spikes, but within two hours the clip is proven fabricated. The candidate faces severe harassment and the paper loses credibility.',
          institutionalNote:
            'Personality Rights (Art. 5 GR) & Press Freedom (Art. 14 GR / ECHR Art. 10): Journalistic freedom carries a duty of basic fact verification before publication.',
        },
        {
          id: 'df-t1-verify-3h',
          label: 'Cross-check sources for 3 hours before publishing anything',
          summary: 'Inspect metadata, eyewitnesses, and obtain an official response from the candidate.',
          effects: { safety: 8, rights: 16, trust: 16, budget: -6 },
          consequence:
            'For three hours critics accuse you of stalling, yet you publish a rigorous report exposing clear AI manipulation flaws.',
          institutionalNote:
            'Media Literacy & Verification: Cross-checking sources shields voters’ democratic judgment against coordinated disinformation.',
        },
        {
          id: 'df-t1-block-request',
          label: 'Ask Leadership for a blanket ban on discussing the clip until polls close',
          summary: 'Prohibit mentioning the video on campus or official school channels.',
          effects: { safety: 12, rights: -14, trust: -10, budget: -4 },
          consequence:
            'Surface calm holds in the yard, yet private group chats boil with conspiracy theories that "Leadership is hiding something."',
          institutionalNote:
            'Ban on Prior Censorship (Art. 14 GR / ECHR Art. 10): Pre-emptive gag orders breed suspicion instead of restoring truth.',
        },
      ],
    },
    {
      id: 'df-turn-2',
      roundNumber: 2,
      title: 'Round 2: Algorithms & Outrage in Group Chats',
      situation:
        'Despite early signs the clip is fake, engagement algorithms boost mocking excerpts. Students fracture into hostile camps.',
      choices: [
        {
          id: 'df-t2-factcheck-guide',
          label: 'Publish a concise visual fact-check guide with 3 clear proofs',
          summary: 'Frame-by-frame audio, lighting, and timestamp comparison in plain language.',
          effects: { safety: 10, rights: 14, trust: 18, budget: -8 },
          consequence:
            'Students begin sharing the debunking guide inside the very chats that mocked the victim. The rumor loses momentum.',
          institutionalNote:
            'EU Digital Services Act (DSA) & Media Literacy: Transparent fact-checking and citizen education build democratic resilience.',
        },
        {
          id: 'df-t2-counter-meme',
          label: 'Release a sarcastic counter-meme targeting rival campaigners',
          summary: 'Fight back with satire and fast humor to flip the mood.',
          effects: { safety: -10, rights: -6, trust: -12, budget: 4 },
          consequence:
            'The meme trends briefly, yet deepens polarization and turns an election debate into personal attacks.',
          institutionalNote:
            'Democratic Debate Standards (RFCDC): Healthy civic dialogue relies on evidence and respect for human dignity.',
        },
        {
          id: 'df-t2-close-chats',
          label: 'Shut down all class group chats under parent pressure',
          summary: 'Suspend student messaging temporarily until tensions subside.',
          effects: { safety: 14, rights: -16, trust: -14, budget: 0 },
          consequence:
            'Sharing drops, yet students resent the collective punishment and migrate to unmoderated anonymous apps.',
          institutionalNote:
            'Proportionality & Free Expression: Blanket communication shutdowns penalize responsible participants alongside bad actors.',
        },
      ],
    },
    {
      id: 'df-turn-3',
      roundNumber: 3,
      title: 'Round 3: Pressure for Pre-Approval Censorship',
      situation:
        'To prevent another incident, the Parents’ Association proposes that every student campaign post or poster be pre-approved by an adult review board.',
      choices: [
        {
          id: 'df-t3-free-speech-rules',
          label: 'Defend free expression paired with clear post-publication accountability',
          summary: 'No prior censorship — enforce accountability afterward for defamation or fabrication.',
          effects: { safety: -4, rights: 18, trust: 14, budget: 0 },
          consequence:
            'Candidates speak freely, though the risk of a reckless last-minute post remains.',
          institutionalNote:
            'Prohibition of Prior Restraint (Art. 14(2) GR / ECHR Art. 10): Free speech excludes prior censorship while preserving post-publication legal responsibility.',
        },
        {
          id: 'df-t3-preapproval',
          label: 'Require prior adult approval for every student post',
          summary: 'No text or video goes live without an official stamp.',
          effects: { safety: 16, rights: -22, trust: -16, budget: -6 },
          consequence:
            'Zero fake clips slip through, yet students call the paper "state-controlled" and disengage from the election.',
          institutionalNote:
            'Democratic Elections & Free Press: Prior censorship hollows out the integrity of free student elections.',
        },
        {
          id: 'df-t3-ai-label-reply',
          label: 'Mandatory AI-content labeling & immediate right of reply',
          summary: 'DSA-inspired transparency rule: synthetic media must carry a label and targets get equal airtime.',
          effects: { safety: 8, rights: 14, trust: 14, budget: -6 },
          consequence:
            'Both parents and students accept the rule as fair: open critique remains free, while undisclosed AI fakes are barred.',
          institutionalNote:
            'EU Digital Services Act & EU AI Act: Mandatory synthetic-media disclosure protects truth without silencing speech.',
        },
      ],
    },
    {
      id: 'df-turn-4',
      roundNumber: 4,
      title: 'Round 4: The Creator Steps Forward — "It Was Just a Joke!"',
      situation:
        'A 10th-grade student admits making the deepfake with a free app "for laughs," never expecting it to go viral. Voting opens tomorrow.',
      choices: [
        {
          id: 'df-t4-restorative',
          label: 'Restorative justice & public correction by the creator',
          summary: 'Public apology, walkthrough of how the fake was made, and a joint media-literacy session.',
          effects: { safety: 6, rights: 16, trust: 18, budget: -4 },
          consequence:
            'The targeted candidate accepts the public repair, classmates see firsthand how AI misleads, and tensions calm before voting.',
          institutionalNote:
            'Restorative Justice & Dignity (Art. 5 GR): Repairing harm restores the victim’s standing while educating the entire community.',
        },
        {
          id: 'df-t4-harsh-punishment',
          label: 'Harsh punishment, multi-day suspension & referral without dialogue',
          summary: 'Strict deterrence so no one dares repeat it.',
          effects: { safety: 12, rights: -14, trust: -10, budget: 0 },
          consequence:
            'The penalty projects toughness, yet some students turn against Leadership and the deepfake is never educationally unpacked.',
          institutionalNote:
            'Pedagogical Proportionality: Punishment without public truth-restoration leaves peers vulnerable to the next fake.',
        },
        {
          id: 'df-t4-quiet-delete',
          label: 'Quiet deletion & silence so it blows over before voting',
          summary: 'Publish no names or clarification "to avoid making a bigger scene."',
          effects: { safety: -12, rights: -10, trust: -18, budget: 4 },
          consequence:
            'Whispers persist, and on election day many voters still believe the clip was genuine.',
          institutionalNote:
            'Transparency & Electoral Integrity: Covering up disinformation leaves reputational harm and ballot distortion unresolved.',
        },
      ],
    },
    {
      id: 'df-turn-5',
      roundNumber: 5,
      title: 'Round 5: Permanent Code of Digital Citizenship & Elections',
      situation:
        'Elections conclude with strong turnout. Now your team submits a permanent framework for tackling campus disinformation.',
      choices: [
        {
          id: 'df-t5-student-factcheck-dsa',
          label: 'Independent student fact-checking desk + EU DSA transparency standards',
          summary: 'Annual training, AI-labeling rule, and fair appeals procedures.',
          effects: { safety: 10, rights: 18, trust: 18, budget: -10 },
          consequence:
            'Requires training and a modest workshop budget, yet builds a lasting culture of critical civic inquiry school-wide.',
          institutionalNote:
            'Council of Europe RFCDC & EU DSA: Active youth citizenship backed by institutional safeguards is democracy’s strongest defense.',
        },
        {
          id: 'df-t5-ban-politics-online',
          label: 'Total ban on all political or election debate online',
          summary: 'Paper posters on hallway boards only for safety.',
          effects: { safety: 14, rights: -20, trust: -16, budget: 6 },
          consequence:
            'The school avoids digital drama and costs, yet students are cut off from modern civic dialogue.',
          institutionalNote:
            'Civic Digital Education (Art. 14 GR / RFCDC): Democratic education teaches youth to debate responsibly online — not to abandon the public square.',
        },
        {
          id: 'df-t5-no-rules',
          label: 'Unmoderated open posting with zero rules or labels',
          summary: '"Everyone judges for themselves" — no role for the paper or review panels.',
          effects: { safety: -14, rights: 6, trust: -14, budget: 10 },
          consequence:
            'Zero cost today, yet in future elections anonymous fakes return stronger and drive qualified candidates away.',
          institutionalNote:
            'EU DSA & Human Dignity: The absence of basic anti-disinformation safeguards empowers manipulation rather than genuine freedom.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'df-deb-1',
      rfcdcCompetence: 'Critical Understanding of Information & Media (RFCDC)',
      question:
        'What red flags and verification steps should we follow before forwarding a shocking video in a class chat?',
    },
    {
      id: 'df-deb-2',
      rfcdcCompetence: 'Balancing Free Expression & Personality Rights (RFCDC)',
      question:
        'Why do democratic constitutions prohibit prior censorship? How can we protect a deepfake target under the EU DSA without silencing legitimate debate?',
    },
    {
      id: 'df-deb-3',
      rfcdcCompetence: 'Collective Responsibility & Restorative Justice (RFCDC)',
      question:
        'If someone creates a misleading meme "as a joke," which response teaches the class most: silent deletion, harsh suspension, or public restorative correction?',
    },
  ],
};

export const CRISIS_SCENARIOS_EN: CrisisScenario[] = [
  FLAGSHIP_CRISIS_SCENARIO_EN,
  YOUTH_BUDGET_SCENARIO_EN,
  VIRAL_DEEPFAKE_SCENARIO_EN,
  ...EXTENDED_CRISIS_SCENARIOS_EN,
];
