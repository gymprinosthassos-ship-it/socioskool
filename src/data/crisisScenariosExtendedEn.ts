import type { CrisisScenario } from '../types/crisisSim';

export const CYBERBULLYING_GROUP_CHAT_SCENARIO_EN: CrisisScenario = {
  id: 'cyberbullying-group-chat',
  title: 'Toxic Group Chat & Peer Exclusion',
  subtitle: '5-Round Crisis Simulator • Social Groups, Socialization & Cyberbullying',
  roleTitle: 'Class Peer Coordinator & Student Mediator',
  briefing:
    'A newly transferred classmate becomes the target of mocking memes and systematic exclusion in the class’s unofficial group chat. Some dismiss it as "just a joke," while the student starts missing school. Over 5 turns, you must break bystander silence and protect dignity without tearing the class apart.',
  axisId: 'AXIS-1',
  axisLabel: 'Axis 1 • Society & Socialization',
  moduleIds: ['MOD-01', 'MOD-02'],
  moduleLabel: 'Units 1–2: Social Groups & Socialization',
  skills: [
    'Empathy & Conflict Resolution',
    'Resisting Peer Pressure',
    'Digital Responsibility',
  ],
  trophy: {
    id: 'trophy-cyberbullying-chat',
    title: 'Community Bridge-Builder',
    icon: '🤝',
    color: 'from-cyan-500 to-sky-600',
  },
  initialMeters: {
    safety: 50,
    rights: 50,
    trust: 50,
    budget: 60,
  },
  turns: [
    {
      id: 'cb-turn-1',
      roundNumber: 1,
      title: 'Round 1: The Mocking Sticker in the Group Chat',
      situation:
        'A popular classmate posts a mocking sticker featuring an edited photo of the new student. Ten peers react with laughing emojis while the chat admin stays silent.',
      choices: [
        {
          id: 'cb-t1-a',
          label: 'Post publicly in the chat that this is not funny and ask to delete it',
          summary: 'Set a clear boundary in front of the entire peer group.',
          effects: { safety: 10, rights: 14, trust: -6 },
          consequence:
            'Several classmates quietly back you up, though 3–4 popular members mock you as "unable to take a joke" and split into a hidden side chat.',
          institutionalNote:
            'Social Norms & Human Dignity (Units 1–2): Unwritten group norms never override fundamental human dignity (Constitutional Art. 2).',
        },
        {
          id: 'cb-t1-b',
          label: 'DM words of support privately to the target while saying nothing in the group',
          summary: 'Avoid public confrontation so you do not become the next target.',
          effects: { safety: -8, rights: 4, trust: -10 },
          consequence:
            'The student appreciates the private kindness, yet the public insult stays visible and group pressure intensifies.',
          institutionalNote:
            'Group Sociology: Silent bystander passivity implicitly normalizes peer bullying.',
        },
        {
          id: 'cb-t1-c',
          label: 'Take a screenshot and forward it straight to the Principal without warning',
          summary: 'Immediate top-down disciplinary escalation.',
          effects: { safety: 14, rights: 6, trust: -16, budget: -6 },
          consequence:
            'The sticker disappears fast, but the chat collapses amid suspicion and accusations of "snitching."',
          institutionalNote:
            'School Socialization: Formal sanctions stop the incident, yet without restorative dialogue group attitudes rarely change.',
        },
      ],
    },
    {
      id: 'cb-turn-2',
      roundNumber: 2,
      title: 'Round 2: Group Project Exclusion',
      situation:
        'Next morning, the class splits into project teams. Nobody picks the new student, and your team captain whispers that "if we include him, our grade will drop."',
      choices: [
        {
          id: 'cb-t2-a',
          label: 'Invite the classmate to your team and assign strengths-based roles for everyone',
          summary: 'Use inclusive role allocation despite initial grumbling.',
          effects: { safety: 8, rights: 14, trust: 10, budget: -8 },
          consequence:
            'You spend extra coordination time, yet the final project is outstanding and the new student participates on equal footing.',
          institutionalNote:
            'UN Convention on the Rights of the Child (Art. 28): Schools cultivate solidarity, inclusion, and mutual respect for every learner.',
        },
        {
          id: 'cb-t2-b',
          label: 'Accept your team’s refusal and ask the teacher to place him elsewhere',
          summary: 'Protect your own clique’s comfort and grade.',
          effects: { safety: -6, rights: -14, trust: -10, budget: 6 },
          consequence:
            'Your group finishes quickly, while the student works alone at the edge of the room and social exclusion deepens.',
          institutionalNote:
            'Social Roles & Exclusion: Placing narrow grade competition above inclusion reinforces social cliques.',
        },
        {
          id: 'cb-t2-c',
          label: 'Propose random team draws for the whole class by the teacher',
          summary: 'Neutral institutional rule so no one is singled out.',
          effects: { safety: 6, rights: 10, trust: -6 },
          consequence:
            'Everyone collaborates across different circles, though cliques complain about losing free choice.',
          institutionalNote:
            'Fairness & Equal Opportunity: Shared rules break informal barriers, yet still benefit from open class dialogue.',
        },
      ],
    },
    {
      id: 'cb-turn-3',
      roundNumber: 3,
      title: 'Round 3: Anonymous "Confessions" Page',
      situation:
        'An anonymous Instagram "confessions" account begins spreading cruel rumors about three students. Perpetrators threaten anyone who speaks up, while parents demand cybercrime police action.',
      choices: [
        {
          id: 'cb-t3-a',
          label: 'Coordinated platform takedown report + confidential counselor & faculty briefing',
          summary: 'Protect victims swiftly through confidential institutional support.',
          effects: { safety: 14, rights: 10, trust: 8, budget: -10 },
          consequence:
            'The page is taken down within hours and the counselor supports affected students, though extra prevention hours strain scheduling.',
          institutionalNote:
            'Constitutional Art. 5 & 9A / Anti-Bullying Frameworks: Schools owe prompt protection, confidentiality, and psychological support.',
        },
        {
          id: 'cb-t3-b',
          label: 'Launch your own anonymous page to expose the bullies publicly',
          summary: 'Retaliate using the exact same anonymous digital tactics.',
          effects: { safety: -18, rights: -14, trust: -12, budget: 4 },
          consequence:
            'An online rumor war erupts with false accusations against innocent students, spiraling out of control.',
          institutionalNote:
            'Rule of Law vs Vigilantism: Anonymous public shaming reproduces abuse and violates due process.',
        },
        {
          id: 'cb-t3-c',
          label: 'Facilitate a confidential class trust circle to address the root conflict',
          summary: 'Structured face-to-face dialogue to repair group norms.',
          effects: { safety: 4, rights: 8, trust: 14, budget: -8 },
          consequence:
            'Several students admit they got swept along, though the rogue page takes an extra day to get removed.',
          institutionalNote:
            'Secondary Socialization (Unit 2): The school operates as a reflective community transforming conflict into civic learning.',
        },
      ],
    },
    {
      id: 'cb-turn-4',
      roundNumber: 4,
      title: 'Round 4: Accountability — Expulsion or Restorative Repair?',
      situation:
        'The two students who started the bullying admit fault, visibly anxious. The Parents’ Association demands a three-day suspension and class transfer, while educators suggest an alternative.',
      choices: [
        {
          id: 'cb-t4-a',
          label: 'Restorative justice plan: accountable apology & joint community action',
          summary: 'Instigators repair the harm directly with the class.',
          effects: { safety: 8, rights: 10, trust: 14, budget: -8 },
          consequence:
            'The targeted student feels genuinely vindicated and class solidarity returns, though a few parents view it as "too soft."',
          institutionalNote:
            'Restorative Justice: Focuses on genuine accountability and reintegration rather than purely punitive removal.',
        },
        {
          id: 'cb-t4-b',
          label: 'Maximum suspension and forced class transfer to make an example',
          summary: 'Strict zero-tolerance deterrence across campus.',
          effects: { safety: 12, rights: -10, trust: -12, budget: 4 },
          consequence:
            'The strict warning lands quickly, yet suspended teens feel alienated and continue hostilities outside school gates.',
          institutionalNote:
            'Socialization & Marginalization: Purely punitive exclusion often shifts conflict off campus without resolving it.',
        },
        {
          id: 'cb-t4-c',
          label: 'Quiet verbal warning with no class discussion to close the file fast',
          summary: 'Minimal paperwork and zero disruption to lessons.',
          effects: { safety: -10, rights: -6, trust: -8, budget: 8 },
          consequence:
            'Daily schedules stay smooth, yet the harmed student feels their pain was swept under the rug.',
          institutionalNote:
            'School Governance: Failing to show visible safeguards erodes trust among vulnerable students.',
        },
      ],
    },
    {
      id: 'cb-turn-5',
      roundNumber: 5,
      title: 'Round 5: Digital Class Charter',
      situation:
        'At week’s end, the class must adopt a lasting framework for class group chats and welcoming new peers.',
      choices: [
        {
          id: 'cb-t5-a',
          label: 'Co-author a Digital Respect Charter & Peer Welcome Buddy Team',
          summary: 'Shared student-crafted norms with regular check-ins.',
          effects: { safety: 12, rights: 12, trust: 14, budget: -6 },
          consequence:
            'Students honor rules they helped design, with minor supply costs for the welcome program.',
          institutionalNote:
            'Unit 1 Civics: Social norms endure when co-created democratically by community members.',
        },
        {
          id: 'cb-t5-b',
          label: 'Total ban on all class group chats backed by parent signatures',
          summary: 'Eliminate online risk through blanket prohibition.',
          effects: { safety: 10, rights: -14, trust: -10, budget: 4 },
          consequence:
            'Visible friction drops, yet students instantly move to hidden chats with zero transparency.',
          institutionalNote:
            'Digital Citizenship: Blanket bans without digital ethics push problems underground.',
        },
        {
          id: 'cb-t5-c',
          label: 'One-off external guest lecture on social media safety',
          summary: 'Expert presentation without ongoing peer mechanisms.',
          effects: { safety: 4, rights: 6, trust: 6, budget: -12 },
          consequence:
            'The talk is engaging, yet eats into school funds and daily habits drift back within a month.',
          institutionalNote:
            'Active Participation: One-off lectures without lasting peer practices produce short-lived impact.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'cb-deb-1',
      rfcdcCompetence: 'Empathy, respect & anti-bullying interaction (RFCDC)',
      question:
        'When does a "joke" in a group chat cross the line into a violation of dignity? Who bears responsibility — only the poster or also silent onlookers?',
    },
    {
      id: 'cb-deb-2',
      rfcdcCompetence: 'Resisting peer pressure & moral courage (RFCDC)',
      question:
        'What makes it so hard for a teenager to disagree publicly with a popular clique, and what safe actions help defend a classmate?',
    },
    {
      id: 'cb-deb-3',
      rfcdcCompetence: 'Co-creating democratic rules of coexistence (RFCDC)',
      question:
        'If we drafted 3 simple ground rules for our own class chat today, what would keep humor alive while ensuring nobody gets hurt?',
    },
  ],
};

export const INTERCULTURAL_FESTIVAL_SCENARIO_EN: CrisisScenario = {
  id: 'intercultural-festival-clash',
  title: 'Multicultural Festival & Stereotypes',
  subtitle: '5-Round Crisis Simulator • Culture, Inclusion & Challenging Prejudice',
  roleTitle: 'Chair of the Student Festival Organizing Committee',
  briefing:
    'Your school is preparing its annual Cultural Festival with students from 7 heritage backgrounds. Suddenly, tensions flare over rumors, cultural stereotypes, parent complaints, and a sharp budget cut. Across 5 turns, turn division into genuine intercultural coexistence.',
  axisId: 'AXIS-1',
  axisLabel: 'Axis 1 • Society & Socialization',
  moduleIds: ['MOD-03'],
  moduleLabel: 'Unit 3: Culture, Stereotypes & Inclusion',
  skills: [
    'Intercultural Dialogue',
    'Challenging Stereotypes',
    'Social Cohesion',
  ],
  trophy: {
    id: 'trophy-intercultural-festival',
    title: 'Intercultural Ambassador',
    icon: '🌈',
    color: 'from-rose-500 to-pink-600',
  },
  initialMeters: {
    safety: 55,
    rights: 52,
    trust: 50,
    budget: 55,
  },
  turns: [
    {
      id: 'if-turn-1',
      roundNumber: 1,
      title: 'Round 1: The Veto Over Stage Time',
      situation:
        'Some 9th graders complain that traditional songs and dishes brought by classmates of migrant backgrounds "take up too much time" and threaten a boycott unless given priority.',
      choices: [
        {
          id: 'if-t1-a',
          label: 'Launch mixed co-creation teams blending 2+ traditions at every booth',
          summary: 'Intercultural collaboration instead of isolated ethnic stalls.',
          effects: { rights: 12, trust: 14, budget: -8 },
          consequence:
            'Coordination takes extra effort and supplies, yet students discover shared musical rhythms and recipes together.',
          institutionalNote:
            'UNESCO Universal Declaration on Cultural Diversity (Unit 3): Cultural diversity is a shared asset for dialogue, not separation.',
        },
        {
          id: 'if-t1-b',
          label: 'Switch to a single majority-culture lineup this year to keep the peace',
          summary: 'Yield to boycott pressure from vocal students.',
          effects: { safety: 6, rights: -20, trust: -14, budget: 6 },
          consequence:
            'Loud protests quiet down today, while 12 families feel pushed out of their own school community.',
          institutionalNote:
            'Constitutional Art. 5 & EU Charter of Fundamental Rights (Art. 21): Non-discrimination based on ethnic or cultural origin.',
        },
        {
          id: 'if-t1-c',
          label: 'Strict timed slots sorted separately by nationality with zero collaboration',
          summary: 'Formal side-by-side quotas without real interaction.',
          effects: { safety: 4, rights: 6, trust: -8 },
          consequence:
            'Everyone performs, yet separate cliques remain intact and mutual stereotypes stay unchallenged.',
          institutionalNote:
            'Unit 3 Civics: Multiculturalism means coexisting side by side; interculturalism means reciprocal dialogue.',
        },
      ],
    },
    {
      id: 'if-turn-2',
      roundNumber: 2,
      title: 'Round 2: Xenophobic Flyers at the Gate',
      situation:
        'Next morning, flyers with anti-refugee stereotypes appear on the school gate. A 13-year-old student breaks down crying in the yard.',
      choices: [
        {
          id: 'if-t2-a',
          label: 'Remove flyers promptly, support the student & run a 20-minute myth-busting workshop',
          summary: 'Firm pedagogical response grounded in facts and care.',
          effects: { safety: 10, rights: 14, trust: 10, budget: -6 },
          consequence:
            'Stereotypes are dismantled with real evidence in class and the student feels visibly protected by peers.',
          institutionalNote:
            'Anti-Racism Legislation & Inclusive Education: Hate stereotypes must be countered with institutional care and factual education.',
        },
        {
          id: 'if-t2-b',
          label: 'Quietly throw the flyers away without mentioning them so "it doesn’t blow up"',
          summary: 'Silent cleanup to avoid awkward conversations.',
          effects: { safety: -8, rights: -12, trust: -14, budget: 4 },
          consequence:
            'Rumors multiply at recess and vulnerable students conclude the school fears standing up for them.',
          institutionalNote:
            'Social Change & Prejudice: Silence in the face of exclusion entrenches discriminatory stereotypes.',
        },
        {
          id: 'if-t2-c',
          label: 'Postpone the entire Festival indefinitely on security grounds',
          summary: 'Cancel the celebration until tensions fade.',
          effects: { safety: 12, rights: -10, trust: -10, budget: -6 },
          consequence:
            'Any immediate friction is avoided, yet it looks as though intimidation succeeded in shutting down the festival.',
          institutionalNote:
            'Democratic Resilience: Public educational institutions must not retreat when confronted with intolerance.',
        },
      ],
    },
    {
      id: 'if-turn-3',
      roundNumber: 3,
      title: 'Round 3: Language Barriers for Families',
      situation:
        'Many non-Greek-speaking parents skip planning meetings because invitations go out only in dense bureaucratic text, yet some parents object to paying for translation.',
      choices: [
        {
          id: 'if-t3-a',
          label: 'Volunteer student/parent multilingual team + clean UDL visual icon cards',
          summary: 'Accessible visual language paired with volunteer peer interpreters.',
          effects: { rights: 12, trust: 14, budget: -6 },
          consequence:
            'Over 25 previously unreached families join actively at minimal cost.',
          institutionalNote:
            'Universal Design for Learning (UDL) & Equal Access: Plain language and visual communication dismantle systemic barriers.',
        },
        {
          id: 'if-t3-b',
          label: 'Keep official notices single-language only — "anyone interested can ask"',
          summary: 'Zero translation budget or adaptation.',
          effects: { safety: 2, rights: -14, trust: -12, budget: 8 },
          consequence:
            'You save staff effort, while the same marginalized households remain invisible.',
          institutionalNote:
            'Social Rights: Formal equality without removing accessibility barriers perpetuates real inequality.',
        },
        {
          id: 'if-t3-c',
          label: 'Hire a commercial translation agency using the rest of the stage budget',
          summary: 'Professional polish at steep financial cost.',
          effects: { rights: 10, trust: 6, budget: -18 },
          consequence:
            'Invitations look immaculate, yet no funds remain for sound equipment or refreshments.',
          institutionalNote:
            'Sound Governance: Upholding rights requires sustainable balancing of human and financial resources.',
        },
      ],
    },
    {
      id: 'if-turn-4',
      roundNumber: 4,
      title: 'Round 4: Heating Shortfall vs Festival Stage',
      situation:
        'A week before the event, municipal funding drops 30% and the indoor hall’s boiler breaks. You must reprioritize spending.',
      choices: [
        {
          id: 'if-t4-a',
          label: 'Daylight courtyard gathering & shared recipe tables without pricey rentals',
          summary: 'Trim commercial stage costs to invest in human connection.',
          effects: { safety: -4, trust: 10, budget: 14, rights: 6 },
          consequence:
            'Warm community spirit draws the neighborhood outdoors and even frees funds for classroom heating repairs.',
          institutionalNote:
            'Social Cohesion & Simplicity: Democratic community life thrives on participation rather than expensive display.',
        },
        {
          id: 'if-t4-b',
          label: 'Charge a €5 entry ticket to afford professional lighting and sound',
          summary: 'Pass stage expenses onto visiting families.',
          effects: { safety: 4, rights: -16, trust: -10, budget: 16 },
          consequence:
            'The budget balances, yet low-income families feel too embarrassed to attend.',
          institutionalNote:
            'Free Public Education (Constitutional Art. 16): Public school events must remain free of financial barriers.',
        },
        {
          id: 'if-t4-c',
          label: 'Borrow quietly from the field-trip fund without assembly approval',
          summary: 'Informal unilateral transfer to solve the cash crunch.',
          effects: { safety: 4, rights: -8, trust: -16, budget: -10 },
          consequence:
            'The stage goes up, yet news of the unauthorized transfer sparks a major trust crisis.',
          institutionalNote:
            'Transparency & Accountability: Good intentions never justify bypassing collective approval of shared funds.',
        },
      ],
    },
    {
      id: 'if-turn-5',
      roundNumber: 5,
      title: 'Round 5: Festival Coverage & Next-Day Legacy',
      situation:
        'A local website wants to film the festival, specifically asking to zoom in on "refugee kids" for a tear-jerking headline. How do you protect dignity and sustain impact?',
      choices: [
        {
          id: 'if-t5-a',
          label: 'Refuse pity framing — joint consented interview with the whole mixed team',
          summary: 'Protect minors’ dignity and spotlight equal student agency.',
          effects: { safety: 8, rights: 14, trust: 14, budget: -4 },
          consequence:
            'Coverage highlights all students as equal co-creators and seeds a permanent intercultural club.',
          institutionalNote:
            'GDPR Art. 8 & Media Ethics: Minors’ images and dignity must never be tokenized for sensationalist framing.',
        },
        {
          id: 'if-t5-b',
          label: 'Approve the zoomed-in spotlight hoping it attracts future donors',
          summary: 'Trade tokenized framing for publicity and donations.',
          effects: { safety: -6, rights: -18, trust: -12, budget: 12 },
          consequence:
            'Visibility brings donations, yet students feel showcased as objects of pity rather than peers.',
          institutionalNote:
            'Unit 3 (Media Literacy): Focusing on victim stereotypes instead of equal agency reinforces division.',
        },
        {
          id: 'if-t5-c',
          label: 'Ban all cameras, press, and parent photos completely',
          summary: 'Total privacy lockdown with zero community outreach.',
          effects: { safety: 10, rights: 10, trust: -6 },
          consequence:
            'Nobody risks exposure, yet the wider neighborhood misses the school’s positive example.',
          institutionalNote:
            'Balancing Rights: Privacy protection pairs best with responsible communication backed by informed consent.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'if-deb-1',
      rfcdcCompetence: 'Awareness of stereotypes & critical cultural understanding (RFCDC)',
      question:
        'What is the difference between merely "tolerating" another culture next to us versus actively "communicating and co-creating" together?',
    },
    {
      id: 'if-deb-2',
      rfcdcCompetence: 'Multilingual & inclusive communication (RFCDC)',
      question:
        'Which invisible barriers (language, cost, fear of judgment) stop families from participating in school or civic life?',
    },
    {
      id: 'if-deb-3',
      rfcdcCompetence: 'Recognizing human dignity over media stereotypes (RFCDC)',
      question:
        'Why can even a "well-meaning" spotlight framing a child solely as an outsider worsen exclusion, and how do we replace it with equal representation?',
    },
  ],
};

export const SCHOOL_CONSTITUTION_SCENARIO_EN: CrisisScenario = {
  id: 'school-constitution-crisis',
  title: 'Emergency School Rules Without a Vote',
  subtitle: '5-Round Crisis Simulator • Constitution, Legality & Democratic Consultation',
  roleTitle: 'President of the 15-Member Student Council',
  briefing:
    'Citing morning tardiness and gate crowding, school leadership issues a sweeping "Emergency Rulebook" within 12 hours, bypassing existing school charters, class assemblies, and student consultation. How do you defend constitutional legality, hierarchy of laws, and democratic participation?',
  axisId: 'AXIS-2',
  axisLabel: 'Axis 2 • State & Constitution',
  moduleIds: ['MOD-04', 'MOD-05'],
  moduleLabel: 'Units 4–5: Political Regimes & Constitution',
  skills: [
    'Constitutional Reasoning',
    'Defending Democratic Institutions',
    'Public Consultation',
  ],
  trophy: {
    id: 'trophy-school-constitution',
    title: 'Constitutional Guardian',
    icon: '📜',
    color: 'from-amber-600 to-yellow-600',
  },
  initialMeters: {
    safety: 55,
    rights: 52,
    trust: 50,
    budget: 55,
  },
  turns: [
    {
      id: 'sc-turn-1',
      roundNumber: 1,
      title: 'Round 1: The Midnight Decree',
      situation:
        'The new decree imposes collective punishment on entire classes whenever an individual offender isn’t found, plus cancellation of recess. Zero consultations took place.',
      choices: [
        {
          id: 'sc-t1-a',
          label: 'Submit a formal constitutional brief citing hierarchy of laws & demand a 48h consultation',
          summary: 'Challenge procedural legality through institutional legal reasoning.',
          effects: { safety: -4, rights: 14, trust: 12, budget: -4 },
          consequence:
            'Faculty recognize sound legal arguments barring collective punishment and pause immediate enforcement pending review.',
          institutionalNote:
            'Hierarchy of Laws (Unit 5): No internal school rulebook may override higher norms (the Constitution & international treaties).',
        },
        {
          id: 'sc-t1-b',
          label: 'Full compliance — "strict order brings discipline, better not question authority"',
          summary: 'Accept unilateral decree without pushback.',
          effects: { safety: 12, rights: -18, trust: -16, budget: 6 },
          consequence:
            'Students line up out of fear for a few mornings, yet campus climate feels authoritarian and resentment boils.',
          institutionalNote:
            'Constitutional Art. 1 & Unit 4: Democratic legitimacy stems from consent and accountability, never unilateral decree.',
        },
        {
          id: 'sc-t1-c',
          label: 'Occupy the building tonight without holding class assembly votes',
          summary: 'Respond by bypassing democratic class votes yourself.',
          effects: { safety: -18, rights: -8, trust: -14, budget: 4 },
          consequence:
            'Classes stop, yet classmates accuse your council of acting just as undemocratically as management.',
          institutionalNote:
            'Principle of Popular Sovereignty (Art. 1): Collective representation holds legitimacy only through transparent member voting.',
        },
      ],
    },
    {
      id: 'sc-turn-2',
      roundNumber: 2,
      title: 'Round 2: Talks & "Honor-Roll Exemptions"',
      situation:
        'During talks, a compromise is floated: keep collective penalties only for "rowdy classes" while exempting honor-roll students and student council officers from gate checks.',
      choices: [
        {
          id: 'sc-t2-a',
          label: 'Reject exemptions — equality before the rule applies to everyone equally',
          summary: 'Defend universal equality over special privileges.',
          effects: { rights: 16, trust: 14, safety: -4 },
          consequence:
            'Refusing special immunity for your own group earns school-wide respect, even though negotiations grow tougher.',
          institutionalNote:
            'Constitutional Art. 4(1) (Equality Before the Law): Rule-of-law standards apply universally without granting elite immunity.',
        },
        {
          id: 'sc-t2-b',
          label: 'Accept the exemption so at least your own friends and class stay untouched',
          summary: 'Privileges for an inner circle instead of fair universal rules.',
          effects: { safety: 4, rights: -18, trust: -18, budget: 4 },
          consequence:
            'Charges of "oligarchy" inside the council spark outrage across classes demanding your resignation.',
          institutionalNote:
            'Political Regimes (Unit 4): When rules shield a favored few, democracy degenerates into oligarchy.',
        },
        {
          id: 'sc-t2-c',
          label: 'Require written rationale for each rule plus an automatic 30-day sunset clause',
          summary: 'Constrict emergency authority in time and transparency.',
          effects: { safety: 6, rights: 8, trust: 8, budget: -4 },
          consequence:
            'Leadership drops the harshest clauses once every rule requires published reasoning and an expiration date.',
          institutionalNote:
            'Proportionality & Sunset Clauses: Even temporary emergency measures in democracies carry strict time limits and scrutiny.',
        },
      ],
    },
    {
      id: 'sc-turn-3',
      roundNumber: 3,
      title: 'Round 3: The Right to Peaceful Assembly',
      situation:
        'Forty students request permission for a peaceful protest with banners in the courtyard during the 45-minute break, but face threats of unexcused absences.',
      choices: [
        {
          id: 'sc-t3-a',
          label: 'Safeguard peaceful recess assembly without disrupting instructional hours',
          summary: 'Protect constitutional assembly rights cleanly.',
          effects: { safety: -4, rights: 16, trust: 12 },
          consequence:
            'Students express themselves peacefully and submit 150 petition signatures without a single incident.',
          institutionalNote:
            'Constitutional Art. 11 (Freedom of Assembly): Citizens have the right to assemble peacefully and without arms.',
        },
        {
          id: 'sc-t3-b',
          label: 'Confiscate all banners and forbid protest speeches to "avoid provocation"',
          summary: 'Pre-emptive suppression of peaceful dissent.',
          effects: { safety: 10, rights: -20, trust: -16 },
          consequence:
            'Surface quiet holds briefly, then frustration erupts as graffiti across walls overnight.',
          institutionalNote:
            'Constitutional Art. 11 & 14: Peaceful dissent is not disorder; silencing it weakens democratic stability.',
        },
        {
          id: 'sc-t3-c',
          label: 'Organize an open town-hall debate between council and administration',
          summary: 'Structured public dialogue before the whole school.',
          effects: { safety: 6, rights: 12, trust: 14, budget: -8 },
          consequence:
            'Both sides present reasoned arguments publicly for the first time, with modest sound setup expenses.',
          institutionalNote:
            'Democratic Pluralism: Open public argument strengthens mutual accountability.',
        },
      ],
    },
    {
      id: 'sc-turn-4',
      roundNumber: 4,
      title: 'Round 4: Funding Positive Alternatives',
      situation:
        'Replacing punitive fines with constructive steps (entrance flow stewards, flexible late slips) requires reallocating School Committee funds.',
      choices: [
        {
          id: 'sc-t4-a',
          label: 'Reallocate committee funds transparently toward preventive measures',
          summary: 'Invest in constructive solutions approved by the School Board.',
          effects: { safety: 10, rights: 8, trust: 10, budget: -12 },
          consequence:
            'Morning entry runs smoothly and every euro spent is posted on the school transparency board.',
          institutionalNote:
            'Budget Transparency: Every policy shift needs sustainable public funding backed by collective approval.',
        },
        {
          id: 'sc-t4-b',
          label: 'Introduce €2 late fines on students to generate school revenue',
          summary: 'Monetary penalties on pupils to balance costs.',
          effects: { safety: 6, rights: -18, trust: -16, budget: 14 },
          consequence:
            'Cash rises briefly until municipal legal counsel strikes the fine down as unconstitutional within 24 hours.',
          institutionalNote:
            'Constitutional Art. 16 & Hierarchy of Laws: Public schools cannot levy arbitrary monetary fines on students.',
        },
        {
          id: 'sc-t4-c',
          label: 'Zero budget spent — ask student volunteers to police their peers at the gate',
          summary: 'Zero cost by turning students into hall enforcers.',
          effects: { safety: -6, rights: 4, trust: 4, budget: 8 },
          consequence:
            'Funds remain untouched, yet peer monitors feel uncomfortable disciplining classmates.',
          institutionalNote:
            'Role Clarity: Students contribute through consultation and mediation, not policing peers.',
        },
      ],
    },
    {
      id: 'sc-turn-5',
      roundNumber: 5,
      title: 'Round 5: Final Charter & Constitutional Clause',
      situation:
        'It is time to vote on the permanent School Charter. Which safeguard do you embed in its final article?',
      choices: [
        {
          id: 'sc-t5-a',
          label: 'Annual review clause + joint ratification vote by students, parents & faculty',
          summary: 'Institutionalize periodic democratic amendment like a national Constitution.',
          effects: { safety: 10, rights: 14, trust: 16, budget: -6 },
          consequence:
            'The charter passes with 82% approval and becomes a model of participatory school governance.',
          institutionalNote:
            'Constitutional Art. 110 & 120 (Unit 5): A living constitution pairs clear amendment rules with civic commitment to defend it.',
        },
        {
          id: 'sc-t5-b',
          label: 'Lock the rulebook for 10 years barring future cohorts from revising it',
          summary: 'Rigid stability by blocking future amendments.',
          effects: { safety: 10, rights: -14, trust: -12, budget: 6 },
          consequence:
            'Current friction stops, yet future classes resent rules they never consented to.',
          institutionalNote:
            'Popular Sovereignty: No cohort may strip future generations of their right to democratic revision.',
        },
        {
          id: 'sc-t5-c',
          label: 'Let every homeroom invent completely separate rules without a shared baseline',
          summary: 'Unchecked fragmentation with zero common framework.',
          effects: { safety: -12, rights: 4, trust: -6 },
          consequence:
            'Contradictory classroom rules breed confusion and complaints of unequal treatment.',
          institutionalNote:
            'Unit 5 (Hierarchy of Rules): Local flexibility works only inside a shared constitutional floor of rights.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'sc-deb-1',
      rfcdcCompetence: 'Understanding rule of law & hierarchy of laws (RFCDC)',
      question:
        'What does "hierarchy of laws" mean in practice? Why can a school or city rulebook never override constitutional guarantees?',
    },
    {
      id: 'sc-deb-2',
      rfcdcCompetence: 'Evaluating democratic procedures & legitimacy (RFCDC)',
      question:
        'Why do rules crafted through consultation — even if delayed by 48 hours — earn stronger compliance than overnight top-down decrees?',
    },
    {
      id: 'sc-deb-3',
      rfcdcCompetence: 'Defending equality without privileges (RFCDC)',
      question:
        'How would you reply if someone argued "exempt top-grade students from the rule"? Which constitutional pillar would that violate?',
    },
  ],
};

export const THREE_POWERS_CRISIS_SCENARIO_EN: CrisisScenario = {
  id: 'three-powers-checks-crisis',
  title: 'The Paper Reveals: Clash of Powers',
  subtitle: '5-Round Crisis Simulator • Three Powers, Press Freedom & Accountability',
  roleTitle: 'Chair of the Independent Class Ethics & Transparency Committee',
  briefing:
    'The student newspaper reveals that the Event Fund awarded a no-bid contract to the Treasurer’s uncle. The school’s three "branches" collide: the Council Board (Executive) orders the paper shut down, the General Assembly (Legislative) moves to rewrite rules mid-probe, and your Oversight Committee (Judiciary) must decide impartially.',
  axisId: 'AXIS-2',
  axisLabel: 'Axis 2 • State & Constitution',
  moduleIds: ['MOD-06'],
  moduleLabel: 'Unit 6: Separation of the Three Powers',
  skills: [
    'Separation of Powers & Accountability',
    'Press Freedom',
    'Independent Judgment',
  ],
  trophy: {
    id: 'trophy-three-powers',
    title: 'Checks & Balances Defender',
    icon: '⚖️',
    color: 'from-orange-500 to-red-600',
  },
  initialMeters: {
    safety: 55,
    rights: 55,
    trust: 50,
    budget: 52,
  },
  turns: [
    {
      id: 'tp-turn-1',
      roundNumber: 1,
      title: 'Round 1: Executive Order to Pull the Issue',
      situation:
        'The Executive Board claims the report "hurts school prestige" before festival week and orders immediate removal of the newspaper issue.',
      choices: [
        {
          id: 'tp-t1-a',
          label: 'Enjoin the ban: the Executive cannot censor the student press',
          summary: 'Uphold separation of powers and constitutional press freedom.',
          effects: { safety: -4, rights: 16, trust: 14, budget: -4 },
          consequence:
            'The paper circulates freely while an evidence-based audit of receipts opens transparently.',
          institutionalNote:
            'Constitutional Art. 26 & 14 (Unit 6): The executive branch cannot exercise prior censorship or interfere with independent review.',
        },
        {
          id: 'tp-t1-b',
          label: 'Allow temporary removal "until we check privately so scandal doesn’t spread"',
          summary: 'Shield leadership reputation at the expense of transparency.',
          effects: { safety: 8, rights: -20, trust: -18, budget: 4 },
          consequence:
            'Editors leak the suppressed issue across social feeds and the whole town talks about a cover-up.',
          institutionalNote:
            'Fourth Estate & Accountability: Cover-ups damage public trust far worse than admitting and fixing an administrative mistake.',
        },
        {
          id: 'tp-t1-c',
          label: 'Let the Executive Board itself put the newspaper on trial for defamation',
          summary: 'Allow the investigated party to act as judge in its own case.',
          effects: { safety: 6, rights: -18, trust: -16 },
          consequence:
            'A guilty ruling takes 10 minutes, blatantly exposing the conflict of interest.',
          institutionalNote:
            'Separation of Powers (Montesquieu / Art. 26): Combining executive and judicial power destroys impartial justice.',
        },
      ],
    },
    {
      id: 'tp-turn-2',
      roundNumber: 2,
      title: 'Round 2: Changing Rules Mid-Investigation',
      situation:
        'While receipts are under audit, the Assembly (Legislative) considers a retroactive amendment stating "no-bid purchases under €800 require no tenders."',
      choices: [
        {
          id: 'tp-t2-a',
          label: 'Rule that any new law applies forward only — never retroactively',
          summary: 'Judge the past contract by the rule that existed when money was spent.',
          effects: { rights: 14, trust: 14, budget: 6, safety: -4 },
          consequence:
            'You prevent whitewashing an old contract with a late vote, safeguarding legal certainty.',
          institutionalNote:
            'Non-Retroactivity & Judicial Independence: Rules of accountability cannot be rewritten mid-game to excuse past acts.',
        },
        {
          id: 'tp-t2-b',
          label: 'Accept retroactive clearance to settle the crisis quietly',
          summary: 'Political compromise to stop friction in the council.',
          effects: { safety: 6, rights: -18, trust: -20, budget: -6 },
          consequence:
            'Auditors feel betrayed and classmates stop believing institutions hold powerful insiders accountable.',
          institutionalNote:
            'Rule of Law (Unit 6): Tailor-made retroactive exemptions dismantle democratic accountability.',
        },
        {
          id: 'tp-t2-c',
          label: 'Dissolve the student council immediately and scrap oversight boards',
          summary: 'Punitive shutdown of representation altogether.',
          effects: { safety: -12, rights: -6, trust: -10, budget: 8 },
          consequence:
            'Students lose all representation while the financial audit stalls unfinished.',
          institutionalNote:
            'Democratic Continuity: Institutional misconduct is cured via checks and accountability, not abolishing democracy.',
        },
      ],
    },
    {
      id: 'tp-turn-3',
      roundNumber: 3,
      title: 'Round 3: The Treasurer’s Presumption of Innocence',
      situation:
        'An anonymous column in the paper claims "the Treasurer stole vacation money," even though documents show sloppy bidding rather than theft. The Treasurer receives threats.',
      choices: [
        {
          id: 'tp-t3-a',
          label: 'Public statement: audit the bidding strictly while upholding presumption of innocence',
          summary: 'Separate proven procedural fault from unproven personal defamation.',
          effects: { safety: 10, rights: 14, trust: 12, budget: -4 },
          consequence:
            'Tensions cool, the newspaper runs a factual correction on the anonymous rumor, and the audit finishes fairly.',
          institutionalNote:
            'ECHR Art. 6 & Press Ethics: Vigorous scrutiny of public acts never excuses baseless accusations without proof.',
        },
        {
          id: 'tp-t3-b',
          label: 'Let rumors escalate unchecked "so people learn to be careful"',
          summary: 'Tolerate trial-by-rumor without verified evidence.',
          effects: { safety: -16, rights: -18, trust: -10, budget: 4 },
          consequence:
            'A 15-year-old endures fierce cyber-harassment over something he did not do, and your committee loses credibility.',
          institutionalNote:
            'Judicial Impartiality (Unit 6): Justice belongs to evidence-based tribunals, never online mob rumors.',
        },
        {
          id: 'tp-t3-c',
          label: 'Shut down the entire newspaper permanently over that single error',
          summary: 'Collective punishment abolishing student journalism.',
          effects: { safety: 8, rights: -16, trust: -14 },
          consequence:
            'Critical reporting vanishes, stripping away the campus’s sole independent watchdog.',
          institutionalNote:
            'Proportionality: Journalism errors merit corrections — never shutting down press freedom.',
        },
      ],
    },
    {
      id: 'tp-turn-4',
      roundNumber: 4,
      title: 'Round 4: Recovery of Funds or Quiet Settlement?',
      situation:
        'Audit complete: zero embezzlement occurred, yet skipping open bids cost €250 more than the lowest quote.',
      choices: [
        {
          id: 'tp-t4-a',
          label: 'Void the improper contract, recover the €250 difference & re-run open bidding',
          summary: 'Full public accountability and recovery of shared funds.',
          effects: { safety: -4, rights: 10, trust: 14, budget: 14 },
          consequence:
            'The €250 returns to the fund, the Treasurer apologizes for cutting corners, and everyone sees oversight working.',
          institutionalNote:
            'Court of Audit & Judicial Review (Unit 6): Voiding irregular public acts protects shared budgets.',
        },
        {
          id: 'tp-t4-b',
          label: 'Keep the overpriced deal because "supplies were already delivered"',
          summary: 'Accept a fait accompli to save time.',
          effects: { safety: 4, rights: -6, trust: -14, budget: -14 },
          consequence:
            'Events proceed smoothly, yet the lesson left behind is "whoever signs fastest wins."',
          institutionalNote:
            'Accountability Rule: Done deals never legalize bypassing public procurement safeguards.',
        },
        {
          id: 'tp-t4-c',
          label: 'Have board members secretly chip in cash from their own pockets to hide the gap',
          summary: 'Private hush-fix out of public view.',
          effects: { safety: 2, rights: -6, trust: -14, budget: 8 },
          consequence:
            'Numbers match until the quiet deal leaks, shattering trust.',
          institutionalNote:
            'Public Integrity: Democratic errors are corrected transparently in daylight, not via backroom cover-ups.',
        },
      ],
    },
    {
      id: 'tp-turn-5',
      roundNumber: 5,
      title: 'Round 5: Permanent Checks & Balances',
      situation:
        'Before your term ends, decide how the school’s three branches will check one another permanently.',
      choices: [
        {
          id: 'tp-t5-a',
          label: 'Open Public Ledger Board + Randomly Drawn Student Audit Panel',
          summary: 'Institutional checks and balances verifying every branch openly.',
          effects: { safety: 8, rights: 12, trust: 16, budget: -4 },
          consequence:
            'Open ledgers cut waste and establish mutual trust among board, assembly, and press.',
          institutionalNote:
            'Unit 6 (Checks & Balances): Democracy works when no branch polices itself — powers keep one another accountable.',
        },
        {
          id: 'tp-t5-b',
          label: 'Hand 100% of spending control back to the Principal with zero student role',
          summary: 'Strip financial responsibility from student governance.',
          effects: { safety: 10, rights: -14, trust: -12, budget: 6 },
          consequence:
            'Procurement mistakes end, yet the student council becomes powerless decoration and engagement drops.',
          institutionalNote:
            'Civic Education: Learning democracy requires supervised responsibility, not eliminating youth agency.',
        },
        {
          id: 'tp-t5-c',
          label: 'Approve all future spending via quick social poll without saving receipts',
          summary: 'Fast informal approval with zero paper trail.',
          effects: { safety: -8, rights: 4, trust: -10, budget: -12 },
          consequence:
            'Decisions move quickly, yet the exact same budget deficit recurs within two months.',
          institutionalNote:
            'Institutional Memory: Speed without audit trails invites recurring misuse.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'tp-deb-1',
      rfcdcCompetence: 'Understanding separation of powers & checks and balances (RFCDC)',
      question:
        'Why isn’t electing "good people" enough? What vital protection do independent checks (Legislative, Executive, Judiciary, Free Press) add between elections?',
    },
    {
      id: 'tp-deb-2',
      rfcdcCompetence: 'Distinguishing public accountability from defamation (RFCDC)',
      question:
        'How do we distinguish responsible investigative journalism from baseless online character assassination?',
    },
    {
      id: 'tp-deb-3',
      rfcdcCompetence: 'Public accountability & resource transparency (RFCDC)',
      question:
        'What simple transparency habit (like a public ledger) would build maximum trust in our own student council?',
    },
  ],
};

export const ERASMUS_EU_CITIZENSHIP_SCENARIO_EN: CrisisScenario = {
  id: 'erasmus-eu-citizenship',
  title: 'Erasmus+ Mission & EU Citizen Rights',
  subtitle: '5-Round Crisis Simulator • European Citizenship, Mobility & EU Values',
  roleTitle: 'Student Delegation Representative for Erasmus+ Mission',
  briefing:
    'Your school is organizing a 16-student educational visit to the European Parliament in Strasbourg. Applications exceed seats, barriers arise around family income and disability access, a medical emergency tests cross-border EU rights, and a fake-news row erupts before the debate. Put EU citizenship into practice across 5 rounds.',
  axisId: 'AXIS-4',
  axisLabel: 'Axis 4 • Europe & World',
  moduleIds: ['MOD-10'],
  moduleLabel: 'Unit 10: The European Union',
  skills: [
    'European Citizenship & Institutions',
    'Equal Opportunity & Mobility',
    'Cross-Border Cooperation',
  ],
  trophy: {
    id: 'trophy-erasmus-eu',
    title: 'European Citizen',
    icon: '🇪🇺',
    color: 'from-blue-600 to-indigo-600',
  },
  initialMeters: {
    safety: 55,
    rights: 54,
    trust: 52,
    budget: 50,
  },
  turns: [
    {
      id: 'eu-turn-1',
      roundNumber: 1,
      title: 'Round 1: Selection Rules — Grades or Equal Opportunity?',
      situation:
        'Grants cover 12 travelers while 4 seats need partial airfare top-ups. Some propose sending "the 16 highest-GPA students who can pay extra."',
      choices: [
        {
          id: 'eu-t1-a',
          label: 'Transparent participation criteria + solidarity fund for low-income families',
          summary: 'Blend civic engagement, fair tie-breakers, and financial aid.',
          effects: { rights: 14, trust: 14, budget: -12, safety: 4 },
          consequence:
            'First-time travelers earn spots through transparent scoring while school reserves take a controlled hit.',
          institutionalNote:
            'TEU Art. 2 & 3 / Erasmus+ Inclusion Strategy: The EU rests on equality and widening youth mobility.',
        },
        {
          id: 'eu-t1-b',
          label: 'Pick only GPA > 19 students able to pay their own airfare difference',
          summary: 'Zero school cost with effortless coordination.',
          effects: { safety: 6, rights: -20, trust: -16, budget: 12 },
          consequence:
            'Funds remain untouched, yet the EU trip turns into a privilege for affluent families, sparking resentment.',
          institutionalNote:
            'EU Charter of Fundamental Rights (Art. 21): Socio-economic status must not exclude students from public opportunities.',
        },
        {
          id: 'eu-t1-c',
          label: 'Pure random lottery ignoring all prior project work',
          summary: 'Pure chance disconnected from active preparation.',
          effects: { safety: -4, rights: 6, trust: -8, budget: -4 },
          consequence:
            'Charges of favoritism vanish, yet students who worked for months feel overlooked.',
          institutionalNote:
            'Balanced Equity: Transparent multi-criteria rubrics recognize both effort and social equity.',
        },
      ],
    },
    {
      id: 'eu-turn-2',
      roundNumber: 2,
      title: 'Round 2: Barrier-Free Mobility & Inclusion',
      situation:
        'A selected wheelchair-using student requires accessible lodging and companion support in Strasbourg. The cheapest hotel lacks an elevator.',
      choices: [
        {
          id: 'eu-t2-a',
          label: 'Book fully accessible hotel + apply for Erasmus+ special inclusion top-up',
          summary: 'Use dedicated EU accessibility grants so everyone stays together.',
          effects: { safety: 10, rights: 16, trust: 12, budget: -10 },
          consequence:
            'Paperwork increases and 10% must be fronted temporarily, yet the entire group stays united.',
          institutionalNote:
            'EU Charter Art. 26: The Union recognizes the right of persons with disabilities to social and institutional integration.',
        },
        {
          id: 'eu-t2-b',
          label: 'Ask the student "to skip this trip so he won’t face hassle"',
          summary: 'Keep the cheap booking by leaving a peer behind.',
          effects: { safety: 4, rights: -22, trust: -18, budget: 8 },
          consequence:
            'Cash is saved, yet discriminatory exclusion shames the school and betrays the mission.',
          institutionalNote:
            'European Accessibility Standards & UN CRPD: Reasonable accommodation is a right, never optional charity.',
        },
        {
          id: 'eu-t2-c',
          label: 'Place him alone in an expensive hotel across town',
          summary: 'Separate accommodation isolating him from peers.',
          effects: { safety: 4, rights: -6, trust: -8, budget: -14 },
          consequence:
            'Step-free access exists, yet social isolation spoils his trip and costs soar.',
          institutionalNote:
            'Genuine Inclusion: Accessibility means living and participating alongside peers, not "separate" margins.',
        },
      ],
    },
    {
      id: 'eu-turn-3',
      roundNumber: 3,
      title: 'Round 3: Exercising EU Citizen Healthcare Rights',
      situation:
        'Upon arriving in France, a student suffers an acute allergic reaction. Without private travel insurance, hospital intake asks for coverage and panic spreads.',
      choices: [
        {
          id: 'eu-t3-a',
          label: 'Present the European Health Insurance Card (EHIC) & alert the national consulate',
          summary: 'Use real cross-border protections guaranteed to every EU citizen.',
          effects: { safety: 16, rights: 12, trust: 10, budget: -2 },
          consequence:
            'The student receives immediate public hospital care on equal terms with French citizens, reassuring families.',
          institutionalNote:
            'Unit 10 Civics (EU Citizenship): With the EHIC and diplomatic/consular protection (TFEU Art. 23), EU Member States protect EU citizens equally.',
        },
        {
          id: 'eu-t3-b',
          label: 'Pay €600 cash out of trip activity funds without claiming coverage',
          summary: 'Quick cash payment ignoring free European entitlements.',
          effects: { safety: 8, rights: -6, trust: -6, budget: -20 },
          consequence:
            'Care is given fast, yet excursion money runs dry without proper reimbursement.',
          institutionalNote:
            'Civic Literacy: Not knowing your EU rights costs you protections you already hold free of charge.',
        },
        {
          id: 'eu-t3-c',
          label: 'Delay hospital care until tomorrow’s return flight home',
          summary: 'Dangerous postponement of medical treatment.',
          effects: { safety: -24, rights: -14, trust: -16, budget: 6 },
          consequence:
            'Delaying emergency care endangers the student’s life and sparks parental outrage.',
          institutionalNote:
            'Duty of Care: Student health and safety always come ahead of administrative confusion.',
        },
      ],
    },
    {
      id: 'eu-turn-4',
      roundNumber: 4,
      title: 'Round 4: Parliament Youth Debate & Misinformation',
      situation:
        'Before the Youth Debate, a partner delegation circulates a misleading blog claiming your country obeys zero EU environmental rules, sparking tension among teens.',
      choices: [
        {
          id: 'eu-t4-a',
          label: 'Share bilingual data calmly & invite them to co-draft a green resolution',
          summary: 'Respond with verified facts and cooperation — not nationalist anger.',
          effects: { rights: 10, trust: 16, safety: 6, budget: -4 },
          consequence:
            'Partner students recognize the flawed source and you co-sponsor a joint climate amendment.',
          institutionalNote:
            'Unit 10 (Schuman Declaration 1950): European unity rests on de facto solidarity and evidence-based dialogue.',
        },
        {
          id: 'eu-t4-b',
          label: 'Stage a noisy walkout from the Parliament chamber in protest',
          summary: 'Break off cooperation through confrontation.',
          effects: { safety: 2, rights: -8, trust: -18 },
          consequence:
            'Misleading claims go unchallenged while your delegation misses the final vote.',
          institutionalNote:
            'Democratic Representation: Walking away from the table hands the floor to unchecked inaccuracies.',
        },
        {
          id: 'eu-t4-c',
          label: 'Post a hostile stereotype meme mocking the other country’s students',
          summary: 'Retaliate with generalizations against a whole nation.',
          effects: { safety: -10, rights: -14, trust: -16, budget: 2 },
          consequence:
            'Moderators reprimand both delegations, derailing the educational exchange.',
          institutionalNote:
            'European Values: Falsehoods are answered with truth, never collective national insults.',
        },
      ],
    },
    {
      id: 'eu-turn-5',
      roundNumber: 5,
      title: 'Round 5: Returning Home & Campus Multiplier Effect',
      situation:
        'Your mission succeeds. How do you ensure the experience enriches everyone rather than remaining "a trip for 16 kids"?',
      choices: [
        {
          id: 'eu-t5-a',
          label: 'Run "Europe in Our Class" peer workshops + rights guide for all grades',
          summary: 'Multiply insights across every classroom in two interactive hours.',
          effects: { safety: 6, rights: 14, trust: 16, budget: -6 },
          consequence:
            'Every student learns about EU institutions, EHIC rights, and youth grants, helping win next year’s accreditation.',
          institutionalNote:
            'Active EU Citizenship: EU programs succeed when returning travelers share skills and opportunities across the whole school.',
        },
        {
          id: 'eu-t5-b',
          label: 'Hold a private certificate ceremony only for the 16 travelers',
          summary: 'Confine recognition strictly to participants.',
          effects: { safety: 4, rights: -6, trust: -12, budget: 6 },
          consequence:
            'The 16 collect souvenirs while the rest of campus feels disconnected.',
          institutionalNote:
            'School Cohesion: Dissemination turns individual mobility into a shared public benefit.',
        },
        {
          id: 'eu-t5-c',
          label: 'Spend remaining EU grant money on a luxury celebration dinner',
          summary: 'Consume public funds on dining instead of dissemination.',
          effects: { safety: 2, rights: -8, trust: -14, budget: -16 },
          consequence:
            'Auditors disallow the expense, leaving the school with a deficit and reputational harm.',
          institutionalNote:
            'EU Financial Accountability: Public grants belong exclusively to transparent educational purposes.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'eu-deb-1',
      rfcdcCompetence: 'Knowledge of EU institutions & citizenship rights (RFCDC)',
      question:
        'What concrete rights (free movement, EHIC healthcare, consular assistance, Erasmus+) does European citizenship give you in everyday life?',
    },
    {
      id: 'eu-deb-2',
      rfcdcCompetence: 'Equal access & reasonable accommodation (RFCDC)',
      question:
        'How can schools guarantee that European opportunities never turn into perks reserved solely for affluent families?',
    },
    {
      id: 'eu-deb-3',
      rfcdcCompetence: 'Evidence-based intercultural dialogue (RFCDC)',
      question:
        'Why did the Schuman Declaration (1950) emphasize "concrete achievements of solidarity," and how does that guide youth disagreements across borders?',
    },
  ],
};

export const UN_HUMANITARIAN_SCENARIO_EN: CrisisScenario = {
  id: 'un-humanitarian-mediation',
  title: 'Youth UN Summit: Humanitarian Aid & Peace',
  subtitle: '5-Round Crisis Simulator • United Nations, Solidarity & Peaceful Resolution',
  roleTitle: 'Lead Youth Delegate at the Model UN Emergency Council',
  briefing:
    'A severe earthquake strikes a cross-border region already strained by years of rivalry between two communities. Roads are severed, medical supplies dwindle, and rumors spread about aid distribution. At the Youth UN Council, you have 5 turns to open humanitarian corridors and build lasting peace.',
  axisId: 'AXIS-4',
  axisLabel: 'Axis 4 • Europe & World',
  moduleIds: ['MOD-11'],
  moduleLabel: 'Unit 11: The UN & World Peace',
  skills: [
    'Peaceful Conflict Resolution',
    'Humanitarian Solidarity',
    'International Diplomacy',
  ],
  trophy: {
    id: 'trophy-un-peace',
    title: 'Peace Diplomat',
    icon: '🕊️',
    color: 'from-indigo-500 to-violet-600',
  },
  initialMeters: {
    safety: 50,
    rights: 52,
    trust: 50,
    budget: 55,
  },
  turns: [
    {
      id: 'un-turn-1',
      roundNumber: 1,
      title: 'Round 1: Opening the Humanitarian Corridor',
      situation:
        'Civilians on both sides urgently need water and surgical kits, yet one border crossing is military-controlled with demands to send aid "exclusively to one side."',
      choices: [
        {
          id: 'un-t1-a',
          label: 'Establish a neutral UN & Red Cross corridor serving civilians on both sides equally',
          summary: 'Impartial humanitarian relief regardless of nationality.',
          effects: { safety: 10, rights: 16, trust: 12, budget: -10 },
          consequence:
            'Despite escort costs and tense talks, convoys cross safely and save lives across both communities.',
          institutionalNote:
            'UN Charter Art. 1 & Humanitarian Law: Relief must follow neutrality, impartiality, and universal human dignity.',
        },
        {
          id: 'un-t1-b',
          label: 'Send aid solely to your allied side for faster border clearance',
          summary: 'Politicized relief leaving neighboring civilians stranded.',
          effects: { safety: -8, rights: -20, trust: -18, budget: 6 },
          consequence:
            'Trucks clear fast, yet accusations of UN bias trigger violent border unrest.',
          institutionalNote:
            'Geneva Conventions: Conditioning civilian survival aid on political allegiance violates core international law.',
        },
        {
          id: 'un-t1-c',
          label: 'Halt every truck for 5 days awaiting a formal diplomatic treaty first',
          summary: 'Administrative paralysis during an acute emergency.',
          effects: { safety: -18, rights: -12, trust: -10, budget: 8 },
          consequence:
            'No funds are spent, yet critical rescue hours pass in the rubble and public trust plunges.',
          institutionalNote:
            'UN Agencies (WHO, UNICEF, UNHCR): In life-threatening disasters, impartial rescue precedes prolonged diplomatic wording.',
        },
      ],
    },
    {
      id: 'un-turn-2',
      roundNumber: 2,
      title: 'Round 2: Protecting Displaced Children & Learning',
      situation:
        'Over 800 children in temporary camps face waterborne illness, homelessness, and risks of child labor exploitation.',
      choices: [
        {
          id: 'un-t2-a',
          label: 'Fund UNICEF/UNHCR "Child-Friendly Safe Spaces" with clean water & schooling',
          summary: 'Combine sanitation, family tracing, and trauma-safe learning.',
          effects: { safety: 14, rights: 14, trust: 10, budget: -14 },
          consequence:
            'Disease drops sharply and youth stay protected off the streets, though relief funds tighten.',
          institutionalNote:
            'Unit 11 (UN Agencies — UNICEF & WHO): Clean water and safe learning shield children during humanitarian emergencies.',
        },
        {
          id: 'un-t2-b',
          label: 'Food drops only — "schools and counseling are an unnecessary luxury now"',
          summary: 'Cut protection programs to preserve cash.',
          effects: { safety: -6, rights: -14, trust: -10, budget: 10 },
          consequence:
            'Rations arrive, yet unsupervised teens drift into exploitative labor.',
          institutionalNote:
            'UN Convention on the Rights of the Child: Protection from exploitation and education never switch off in crises.',
        },
        {
          id: 'un-t2-c',
          label: 'Evacuate all minors to a distant city without parental contact systems',
          summary: 'Unilateral relocation severing family links.',
          effects: { safety: 8, rights: -16, trust: -14, budget: -8 },
          consequence:
            'Buildings offer shelter, yet terrified parents lose track of their children.',
          institutionalNote:
            'Child Rights Law (Art. 9): Arbitrary separation of children from families violates fundamental protections.',
        },
      ],
    },
    {
      id: 'un-turn-3',
      roundNumber: 3,
      title: 'Round 3: Propaganda & Disinformation Against Aid Workers',
      situation:
        'Viral rumors accuse UN volunteers of hoarding medicine. Angry crowds threaten to block medical convoys.',
      choices: [
        {
          id: 'un-t3-a',
          label: 'Publish a live open inventory dashboard + invite local community monitors',
          summary: 'Radical supply transparency paired with local oversight.',
          effects: { safety: 12, rights: 8, trust: 16, budget: -6 },
          consequence:
            'Once residents verify every crate reaching clinics alongside local monitors, trust rebounds.',
          institutionalNote:
            'International Accountability: Open verifiable records and local co-monitoring defeat disinformation.',
        },
        {
          id: 'un-t3-b',
          label: 'Shut down local community radio & surround clinics with armed guards',
          summary: 'Suppression and militarization around aid sites.',
          effects: { safety: 10, rights: -18, trust: -16, budget: -10 },
          consequence:
            'Clashes pause briefly, yet censorship and guns next to clinics fuel deeper paranoia.',
          institutionalNote:
            'Diplomacy vs Coercion: Silencing local voices rarely extinguishes rumors — it confirms suspicion.',
        },
        {
          id: 'un-t3-c',
          label: 'Pull all international observers out until "things calm down"',
          summary: 'Withdraw oversight under rumor pressure.',
          effects: { safety: -14, rights: -12, trust: -16, budget: 10 },
          consequence:
            'Staff stay safe, yet black-market networks seize relief supplies.',
          institutionalNote:
            'UN Field Presence (Unit 11): International observers protect civilians against abuse.',
        },
      ],
    },
    {
      id: 'un-turn-4',
      roundNumber: 4,
      title: 'Round 4: Sustainable Shelter vs Tied Sponsorship',
      situation:
        'Reconstruction begins. A corporate donor offers 200 flimsy uninsulated plastic huts on condition that its logo blankets all media coverage.',
      choices: [
        {
          id: 'un-t4-a',
          label: 'Insist on weather-insulated recyclable shelters built with local artisans',
          summary: 'Dignified housing that boosts local recovery and climate resilience.',
          effects: { safety: 12, rights: 10, trust: 14, budget: -12 },
          consequence:
            'Setup costs more and takes one extra week, yet shelters endure winter and create local jobs.',
          institutionalNote:
            'UN Resilient Recovery Principles: Humanitarian aid should empower communities rather than lock in dependency.',
        },
        {
          id: 'un-t4-b',
          label: 'Accept the free branded shacks immediately to save budget',
          summary: 'Zero upfront expense at severe quality cost.',
          effects: { safety: -8, rights: -10, trust: -10, budget: 16 },
          consequence:
            'Cash looks great month one until autumn rains flood the units and leave tons of plastic waste.',
          institutionalNote:
            'Human Dignity (UDHR Art. 25): Adequate housing is a fundamental right, not disposable PR.',
        },
        {
          id: 'un-t4-c',
          label: 'Reject the offer publicly without arranging any backup shelters',
          summary: 'Symbolic refusal with zero practical alternative.',
          effects: { safety: -14, rights: 6, trust: -12, budget: -6 },
          consequence:
            'Statements draw applause on paper while families spend weeks longer in torn tents.',
          institutionalNote:
            'Responsible Governance: Saying no to bad options demands a fast, actionable alternative.',
        },
      ],
    },
    {
      id: 'un-turn-5',
      roundNumber: 5,
      title: 'Round 5: Turning Crisis Relief into Lasting Peace',
      situation:
        'Rescuers from both communities worked side by side. At the Youth UN closing session, what lasting pact do you propose?',
      choices: [
        {
          id: 'un-t5-a',
          label: 'Permanent Cross-Border Youth Civil Protection & School Exchange Commission',
          summary: 'Turn shared emergency solidarity into a permanent peace institution.',
          effects: { safety: 12, rights: 12, trust: 18, budget: -8 },
          consequence:
            'Youth delegates from both sides sign a joint cooperation charter and launch an annual Peace School.',
          institutionalNote:
            'UNESCO & UN Charter (Unit 11): "Since wars begin in the minds of human beings, it is in the minds of human beings that the defenses of peace must be constructed."',
        },
        {
          id: 'un-t5-b',
          label: 'Issue a polite thank-you press release with zero follow-up mechanisms',
          summary: 'End the summit without institutional continuity.',
          effects: { safety: 4, rights: 2, trust: -10, budget: 8 },
          consequence:
            'Cameras leave and old suspicions slowly return within months.',
          institutionalNote:
            'International Cooperation: Peace is not merely the absence of conflict; it requires ongoing institutional care.',
        },
        {
          id: 'un-t5-c',
          label: 'Station permanent armed border patrols without community dialogue',
          summary: 'Impose calm externally without reconciliation.',
          effects: { safety: 12, rights: -10, trust: -10, budget: -12 },
          consequence:
            'Clashes stay suppressed, yet walls of distrust persist at steep ongoing cost.',
          institutionalNote:
            'Peaceful Settlement (UN Charter Ch. VI): Durable peace rests on mediation and shared trust projects.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'un-deb-1',
      rfcdcCompetence: 'Humanitarian impartiality & international law (RFCDC)',
      question:
        'Why does international humanitarian law require water, medicine, and shelter to reach all civilians regardless of political side?',
    },
    {
      id: 'un-deb-2',
      rfcdcCompetence: 'Evaluating information in international crises (RFCDC)',
      question:
        'How can rumors derail even a lifesaving mission, and why is open inventory transparency an instrument of peace?',
    },
    {
      id: 'un-deb-3',
      rfcdcCompetence: 'Peaceful conflict resolution & solidarity (RFCDC)',
      question:
        'What active peace-building role can schools and youth exchanges play in dismantling historical prejudice across borders?',
    },
  ],
};

export const CLIMATE_HEATWAVE_SCENARIO_EN: CrisisScenario = {
  id: 'climate-heatwave-school',
  title: 'City Heatwave: Climate Crisis & School Action',
  subtitle: '5-Round Crisis Simulator • Sustainability, Equity & Agenda 2030',
  roleTitle: 'Student Eco-Action Representative to the Municipality',
  briefing:
    'A prolonged 41°C heatwave hits your city during final exams. Classrooms overheat, asphalt yards scorch, power bills threaten school funds, and whispers claim "only pricey private tutors offer A/C." Across 5 turns, align climate action, social equity, and sustainable development (SDG 2030).',
  axisId: 'AXIS-4',
  axisLabel: 'Axis 4 • Europe & World',
  moduleIds: ['MOD-12'],
  moduleLabel: 'Unit 12: Globalization & Sustainable Development',
  skills: [
    'Climate & Ecological Responsibility',
    'Sustainable Development (SDG 2030)',
    'Systems Thinking',
  ],
  trophy: {
    id: 'trophy-climate-action',
    title: 'Sustainability Pioneer',
    icon: '🌍',
    color: 'from-green-500 to-emerald-700',
  },
  initialMeters: {
    safety: 50,
    rights: 54,
    trust: 52,
    budget: 55,
  },
  turns: [
    {
      id: 'cl-turn-1',
      roundNumber: 1,
      title: 'Round 1: Courtyard at 41°C',
      situation:
        'Three students get dizzy from heat. City hall floats cutting 4 mature shade plane trees and installing 20 uninsulated A/C units — versus nature-based cooling.',
      choices: [
        {
          id: 'cl-t1-a',
          label: 'Green schoolyard: preserve shade trees + pergolas & chilled hydration points',
          summary: 'Nature-based cooling keeping energy bills and emissions low.',
          effects: { safety: 12, rights: 8, trust: 12, budget: -10 },
          consequence:
            'Courtyard heat drops 4–5°C via shade and cross-ventilation while electricity costs stay sustainable.',
          institutionalNote:
            'UN SDGs 11 & 13 (Unit 12): Nature-based urban cooling lowers urban heat islands without worsening climate emissions.',
        },
        {
          id: 'cl-t1-b',
          label: 'Cut the trees for parking & run 20 A/C units with leaky windows',
          summary: 'Heavy fossil cooling ignoring energy waste.',
          effects: { safety: 6, rights: -10, trust: -14, budget: -18 },
          consequence:
            'Rooms cool briefly before power bills blow the budget and the treeless yard turns into an oven.',
          institutionalNote:
            'Energy Waste vs Sustainability: Treating symptoms with wasteful cooling deepens the underlying climate crisis.',
        },
        {
          id: 'cl-t1-c',
          label: 'Shut school completely with zero remote classes or cooled study rooms',
          summary: 'Simple shutdown with zero spending.',
          effects: { safety: 4, rights: -14, trust: -10, budget: 10 },
          consequence:
            'Funds stay intact while students in uncooled homes and working parents lose vital support.',
          institutionalNote:
            'Climate Justice: Climate hazards hit low-income households hardest — public schools must safeguard equal opportunity.',
        },
      ],
    },
    {
      id: 'cl-turn-2',
      roundNumber: 2,
      title: 'Round 2: Health Equity & Heatwave Exams',
      situation:
        'A student with asthma and pupils from neighborhoods hit by blackouts struggle to study. How do you adapt school schedules?',
      choices: [
        {
          id: 'cl-t2-a',
          label: 'Cool early-morning timetable, adaptive exam slots & free cooled afternoon study hall',
          summary: 'Protect vulnerable health while preserving fair study conditions for all.',
          effects: { safety: 14, rights: 16, trust: 12, budget: -8 },
          consequence:
            'Students from heat-burdened flats gain a quiet cooled study haven and exams run safely.',
          institutionalNote:
            'SDGs 4 & 10 (Quality Education & Reduced Inequalities): Climate adaptation guarantees nobody gets left behind.',
        },
        {
          id: 'cl-t2-b',
          label: '"Survival of the fittest" — refuse any schedule or exam adjustments',
          summary: 'Rigid indifference to vulnerable pupils’ health.',
          effects: { safety: -18, rights: -16, trust: -14, budget: 6 },
          consequence:
            'Heat exhaustion triggers fainting in class and widespread outrage from families.',
          institutionalNote:
            'Constitutional Health Protections (Art. 21): Rigid bureaucracy never outranks students’ bodily safety.',
        },
        {
          id: 'cl-t2-c',
          label: 'Hand out 600 single-use plastic water bottles daily without recycling',
          summary: 'Quick hydration creating a plastic mountain.',
          effects: { safety: 10, rights: 4, trust: -6, budget: -12 },
          consequence:
            'Everyone stays hydrated while 3,000 plastic bottles pile up within a single week.',
          institutionalNote:
            'SDG 12 (Responsible Consumption): Refill stations and reusable flasks deliver the same safety without pollution.',
        },
      ],
    },
    {
      id: 'cl-turn-3',
      roundNumber: 3,
      title: 'Round 3: "Greenwashing" Offer from a Polluting Plant',
      situation:
        'A local factory recently fined for dumping waste in the river offers €15,000 for school cooling — if students award it the "Youth Green Award" on live TV.',
      choices: [
        {
          id: 'cl-t3-a',
          label: 'Refuse greenwashing — pursue public EU/municipal solar & insulation grants',
          summary: 'Reject PR whitewashing and campaign for clean public investment.',
          effects: { rights: 14, trust: 16, budget: -8, safety: 4 },
          consequence:
            'You forgo quick cash, yet your evidence-backed municipal proposal wins approval for rooftop solar panels!',
          institutionalNote:
            'Critical Ecological Citizenship (Unit 12): "Greenwashing" exploits youth credibility to mask real environmental harm.',
        },
        {
          id: 'cl-t3-b',
          label: 'Take the €15,000 and present the "Green Award" to the polluter',
          summary: 'Quick corporate cash at the cost of integrity.',
          effects: { safety: 6, rights: -12, trust: -22, budget: 20 },
          consequence:
            'School coffers fill while eco-groups and classmates denounce the hypocrisy.',
          institutionalNote:
            'SDG 16 (Accountable Institutions): Moral credibility in sustainability education cannot be sold for sponsorship.',
        },
        {
          id: 'cl-t3-c',
          label: 'Demand verified river cleanup before any partnership is considered',
          summary: 'Enforce strict environmental accountability instead of empty awards.',
          effects: { rights: 10, trust: 10, budget: -4, safety: 4 },
          consequence:
            'The company drops the PR award request and contributes a smaller verified environmental grant.',
          institutionalNote:
            '"Polluter Pays" Principle (EU Law & Art. 24): Ecological repair precedes corporate branding.',
        },
      ],
    },
    {
      id: 'cl-turn-4',
      roundNumber: 4,
      title: 'Round 4: Car-Free School Street & Local Shops',
      situation:
        'Morning traffic gridlock spikes heat and exhaust outside the gate, yet nearby shopkeepers fear a permanent street closure will hurt deliveries.',
      choices: [
        {
          id: 'cl-t4-a',
          label: 'Timed "School Street" pedestrian zones (8:00–8:30 & 13:45–14:15) + bike lane deal',
          summary: 'Smart time-windows protecting air quality while keeping shop access open.',
          effects: { safety: 16, rights: 8, trust: 12, budget: -6 },
          consequence:
            'Gate traffic hazards drop to zero, shops handle deliveries smoothly off-peak, and walking feels safe.',
          institutionalNote:
            'SDG 11 (Sustainable Cities): Collaborative compromises deliver clean air and safety without economic conflict.',
        },
        {
          id: 'cl-t4-b',
          label: 'Keep allowing private SUVs to idle on the gate sidewalk for convenience',
          summary: 'Zero change to car-first habits.',
          effects: { safety: -16, rights: -10, trust: -8, budget: 4 },
          consequence:
            'Exhaust fumes drift into classrooms and a student in a wheelchair narrowly avoids a collision.',
          institutionalNote:
            'Constitutional Art. 24: A healthy environment is a shared right and collective duty.',
        },
        {
          id: 'cl-t4-c',
          label: 'Blockade the main avenue 24/7 unilaterally without municipal transit planning',
          summary: 'Unplanned blockade causing side-street gridlock.',
          effects: { safety: -8, rights: 2, trust: -14, budget: -6 },
          consequence:
            'Neighboring streets jam completely and public buses fall 40 minutes behind schedule.',
          institutionalNote:
            'Systems Thinking: Mobility reforms need coordinated planning so congestion isn’t just pushed next door.',
        },
      ],
    },
    {
      id: 'cl-turn-5',
      roundNumber: 5,
      title: 'Round 5: The School 2030 Climate Pact',
      situation:
        'Your Eco-Action plan concludes. Which lasting infrastructure practice ensures resilience for future summers?',
      choices: [
        {
          id: 'cl-t5-a',
          label: 'School Energy Community (solar roof) + Composting & Rainwater Harvesting',
          summary: 'Generate clean power, slash bills, and practice circular economy daily.',
          effects: { safety: 10, rights: 12, trust: 14, budget: -8 },
          consequence:
            'Electricity costs drop 45%, classes practice circular sustainability hands-on, and savings fund student clubs.',
          institutionalNote:
            'Unit 12 (Agenda 2030 — SDGs 7, 12, 13): Clean energy and circular systems benefit environment, learning, and budgets together.',
        },
        {
          id: 'cl-t5-b',
          label: 'Only "Turn Off the Lights" posters with zero building upgrades',
          summary: 'Symbolic reminders relying solely on individual habits.',
          effects: { safety: 2, rights: 2, trust: -8, budget: 6 },
          consequence:
            'Cheap and fast, yet the poorly insulated building still overheats and bills stay high.',
          institutionalNote:
            'Individual vs Structural Action: Personal habits matter, yet cannot replace structural green upgrades.',
        },
        {
          id: 'cl-t5-c',
          label: 'Buy pricey environmental sensors that sit locked inside a storage closet',
          summary: 'Showpiece gadgets detached from curriculum or repairs.',
          effects: { safety: 2, rights: 4, trust: -8, budget: -16 },
          consequence:
            'Expensive monitors gather dust within two months while classrooms stay hot.',
          institutionalNote:
            'Sustainable Innovation: Tech succeeds only when paired with active student stewardship and measurable impact.',
        },
      ],
    },
  ],
  debriefProtocol: [
    {
      id: 'cl-deb-1',
      rfcdcCompetence: 'Climate justice & equal access (RFCDC)',
      question:
        'Why is the climate crisis simultaneously an issue of social justice and human rights — not merely a weather forecast?',
    },
    {
      id: 'cl-deb-2',
      rfcdcCompetence: 'Critical media discernment against greenwashing (RFCDC)',
      question:
        'How can citizens tell genuine environmental stewardship apart from corporate or political "greenwashing"?',
    },
    {
      id: 'cl-deb-3',
      rfcdcCompetence: 'Commitment to UN Agenda 2030 Sustainable Development Goals (RFCDC)',
      question:
        'Which single collective action (shade, timed car-free gate, refill water, solar energy) could our own school begin this very month?',
    },
  ],
};

export const EXTENDED_CRISIS_SCENARIOS_EN: CrisisScenario[] = [
  CYBERBULLYING_GROUP_CHAT_SCENARIO_EN,
  INTERCULTURAL_FESTIVAL_SCENARIO_EN,
  SCHOOL_CONSTITUTION_SCENARIO_EN,
  THREE_POWERS_CRISIS_SCENARIO_EN,
  ERASMUS_EU_CITIZENSHIP_SCENARIO_EN,
  UN_HUMANITARIAN_SCENARIO_EN,
  CLIMATE_HEATWAVE_SCENARIO_EN,
];
