// Edit this file to update the schedule, reading list, and interview practice.
window.PREP = {
  interviewDate: '2026-12-08',
  lastUpdated: '2026-11-28',
  timeZone: 'Europe/London',
  recruiterCall: 'For an introductory talent acquisition call, prepare to explain your interest, relevant experience and availability. Ask how Janes assesses research skills in the next stage.',
  vacancyUrl: 'https://www.glassdoor.co.uk/job-listing/research-analyst-central-asia-and-cis-janes-JV_IC3314108_KO0,37_KE38,43.htm?jl=1010318344645',
  documents: [],
  days: [
    {
      date: '2026-11-27', stage: 'Role and fit', title: 'Get clear on the job', minutes: 45,
      goal: 'Explain in one sentence why Janes’s mix of country profiles, current assessments and event verification interests you.',
      tasks: [
        ['brief', 'Review the vacancy and identify the three main outputs.', 'vacancy', 'Vacancy'],
        ['fit', 'Compare the CV you submitted with the role and note two relevant examples.', 'notes', 'Interview notes'],
      ],
    },
    {
      date: '2026-11-28', stage: 'Role and fit', title: 'Learn how Janes works', minutes: 45,
      goal: 'Explain the difference between updating a country baseline and assessing what has changed today.',
      tasks: [
        ['products', 'Read the interviewer and company briefing and rehearse a one-minute answer to “Why Janes?”', 'briefing', 'Janes briefing'],
        ['practical', 'Record your current commitments, realistic start date and Croydon working arrangements.', 'notes', 'Interview notes'],
      ],
    },
    {
      date: '2026-11-29', stage: 'Evidence and motivation', title: 'Choose your evidence', minutes: 60,
      goal: 'Choose examples that show what you did, what changed and how the skill applies to the role.',
      tasks: [
        ['research', 'Write examples about conflicting evidence and a dataset you worked on.', 'notes', 'Evidence examples'],
        ['people', 'Write examples about a difficult deadline and responding to feedback.', 'notes', 'Evidence examples'],
      ],
    },
    {
      date: '2026-11-30', stage: 'Evidence and motivation', title: 'Rehearse the career move', minutes: 60,
      goal: 'Give a 60–90 second opening that connects your research and career goals to the daily work at Janes.',
      tasks: [
        ['opening', 'Say your opening and your answer to “Why this move now?” aloud.', 'mock', 'Practise a question'],
        ['map', 'Use the regional overview and map to place the five countries, Caspian Sea and Fergana Valley.', 'reading/regional', 'Regional overview'],
      ],
    },
    {
      date: '2026-12-01', stage: 'Regional knowledge', title: 'Compare the five countries', minutes: 90,
      goal: 'Be able to compare two countries on how power is organised, their economic dependencies and their security relationships.',
      tasks: [
        ['profiles', 'Read the executive summaries and strategic outlooks of the five BTI profiles.', 'reading/country', 'Country readings'],
        ['cards', 'Fill the country cards and check one current development per country.', 'region', 'Country cards'],
      ],
    },
    {
      date: '2026-12-02', stage: 'Regional knowledge', title: 'Prepare a regional assessment', minutes: 120,
      goal: 'Prepare three brief ideas and rehearse your strongest. Start with a judgment, support it with dated evidence and say what would change your view.',
      tasks: [
        ['security', 'Read selected passages on Russia, China and regional security.', 'reading/security', 'Security readings'],
        ['regional-brief', 'Draft briefs on security partnerships, domestic change and infrastructure or economic dependencies.', 'region', 'Issue briefs'],
        ['language', 'Try reading an original Russian-language item and describe the tasks you can do reliably.', 'notes', 'Language notes'],
      ],
    },
    {
      date: '2026-12-03', stage: 'First mock', title: 'Run the first recruiter mock', minutes: 45,
      goal: 'Complete a 30-minute conversation and 15-minute debrief. Capture three answers to improve.',
      tasks: [
        ['mock', 'Run the recruiter mock without coaching, with a partner or on your own.', 'mock', 'Start the recruiter mock'],
        ['feedback', 'Score the interview and immediately repeat the three weakest answers.', 'mock', 'Mock scorecard'],
      ],
    },
    {
      date: '2026-12-04', stage: 'Refine and verify', title: 'Fix the weakest answers', minutes: 45,
      goal: 'For each vague answer, add one concrete action you took and explain the result in plain English.',
      tasks: [
        ['repair', 'Rewrite the three weakest answers using feedback from the mock.', 'notes', 'Interview notes'],
        ['timed', 'Repeat each answer aloud in 90 seconds or less.', 'mock', 'Practise with the timer'],
      ],
    },
    {
      date: '2026-12-05', stage: 'Refine and verify', title: 'Try the verification exercise', minutes: 30,
      goal: 'Practise assessing conflicting sources and writing a short note. Focus on how you explain uncertainty under time pressure.',
      tasks: [
        ['drill', 'Write a short assessment from the fictional source packet and give a two-minute briefing.', 'mock/technical', 'Source verification exercise'],
        ['standard', 'Check your corroboration, uncertainty and criteria for an update.', 'mock/technical', 'Review the exercise'],
      ],
    },
    {
      date: '2026-12-06', stage: 'Second mock', title: 'Run the second recruiter mock', minutes: 45,
      goal: 'Show that you can answer naturally as the conversation moves between motivation, regional knowledge and practical fit.',
      tasks: [
        ['mock', 'Run the second mock with follow-up questions and compare your scores.', 'mock/second', 'Start the second mock'],
        ['questions', 'Pick three questions for the recruiter about the work, working arrangements and next stage.', 'notes', 'Questions for the recruiter'],
      ],
    },
    {
      date: '2026-12-07', stage: 'Interview check', title: 'Refresh the evidence and logistics', minutes: 45,
      goal: 'Have one reference sheet ready and confirm the time, time zone and meeting details from the invitation.',
      tasks: [
        ['news', 'Check for changes since the dates on your regional briefs and trace new claims to their sources.', 'reading/news', 'News watch'],
        ['sheet', 'Review and print your reference sheet if useful, then test the interview link and audio.', 'notes', 'Final reference sheet'],
      ],
    },
    {
      date: '2026-12-08', stage: 'Interview day', title: 'Warm up for the conversation', minutes: 20,
      goal: 'Review your shortlist of examples, say the opening once and leave time to listen to the recruiter’s questions.',
      tasks: [
        ['review', 'Review your opening, four examples and one regional judgment.', 'notes', 'Final reference sheet'],
        ['ready', 'Check the meeting details and have your questions for the recruiter ready.', 'notes', 'Questions for the recruiter'],
      ],
    },
  ],
  readings: [
    {
      id: 'overview', group: 'regional', title: 'Central Asia fact sheet', source: 'European Parliament', minutes: 40,
      url: 'https://www.europarl.europa.eu/factsheets/en/sheet/178/central-asia',
      focus: 'Read the regional overview and country sections with a map. Skim the EU legal detail. Explain why geography matters for security and trade.',
      extra: [{ title: 'UN regional map (2011)', url: 'https://www.un.org/geospatial/sites/default/files/files/documents/2020/May/centralasia_3763r7_dec11.pdf' }],
    },
    ...[
      ['KAZ', 'Kazakhstan', 'Power consolidation, elite networks and the distinction between institutional reform and political competition.'],
      ['UZB', 'Uzbekistan', 'Economic and administrative reform alongside restricted political competition.'],
      ['KGZ', 'Kyrgyzstan', 'The shift towards stronger presidential control and the changing role of security institutions.'],
      ['TJK', 'Tajikistan', 'Succession, remittance dependence and the difference between domestic repression and external security threats.'],
      ['TKM', 'Turkmenistan', 'Leadership arrangements, gas dependence and limited information access.'],
    ].map(([id, country, focus]) => ({
      id: id.toLowerCase(), group: 'country', title: `${country} country report`,
      source: 'BTI 2026 · baseline through January 2025', minutes: 18,
      url: `https://bti-project.org/en/reports/country-report/${id}`, focus: `Read the executive summary and strategic outlook. Focus on ${focus[0].toLowerCase()}${focus.slice(1)}`,
    })),
    {
      id: 'russia', group: 'security', title: 'Russia as a security actor in Central Asia', source: 'Kristiina Silvan · FIIA · November 2026', minutes: 30,
      url: 'https://fiia.fi/en/publication/russia-as-a-security-actor-in-central-asia',
      focus: 'Compare procurement, training and institutional ties across countries. Explain how Russia can lose primacy in some areas while retaining influence in others.',
    },
    {
      id: 'china', group: 'security', title: 'How Chinese security became a global export', source: 'Temur Umarov · Carnegie · 2 February 2026', minutes: 20,
      url: 'https://carnegieendowment.org/russia-eurasia/politika/2026/01/china-global-security-provider',
      focus: 'Focus on policing and training. Compare China’s role with Russia’s and explain why Central Asian governments seek different partnerships.',
    },
    {
      id: 'un', group: 'security', title: 'UN Monitoring Team report S/2026/651', source: 'UN Security Council · August 2026', minutes: 20,
      url: 'https://main.un.org/securitycouncil/en/sanctions/1267/monitoring-team/reports',
      focus: 'Open the thirty-eighth report and skim the regional assessment. Note the information cutoff and which claims the report attributes to member states.',
      extra: [{ title: 'UN document record', url: 'https://digitallibrary.un.org/record/4124567?v=pdf' }],
    },
    {
      id: 'kaz-politics', group: 'regional', title: 'Where are Tokayev’s political reforms leading Kazakhstan?', source: 'Temur Umarov · Carnegie · 22 July 2026', minutes: 20,
      url: 'https://carnegieendowment.org/russia-eurasia/politika/2026/07/kazakhstan-constitution-new-tokaev',
      focus: 'Explain the constitutional changes and why the author reads them through succession and executive power. Check developments since publication.',
    },
    {
      id: 'kgz-politics', group: 'regional', title: 'Kyrgyzstan after the split in the ruling tandem', source: 'Temur Umarov · Carnegie · 17 February 2026', minutes: 20,
      url: 'https://carnegieendowment.org/russia-eurasia/politika/2026/02/kyrgyzstan-political-turmoil',
      focus: 'Use the Japarov–Tashiev split to update the BTI baseline. Identify one institutional change and one piece of evidence that would test the author’s interpretation.',
    },
    {
      id: 'borders', group: 'regional', title: 'Cross-border cooperation in the Fergana Valley', source: 'United Nations Regional Centre for Preventive Diplomacy', minutes: 10,
      url: 'https://unrcca.unmissions.org/en/news/srsg-kaha-imnadze-travels-fergana-valley-observe-dynamics-cross-border-cooperation',
      focus: 'Learn the 2025 border agreement context. Identify implementation evidence such as sustained access and regular cooperation.',
    },
    {
      id: 'water', group: 'infrastructure', title: 'Shared water management and conservation', source: 'World Bank · 21 July 2026', minutes: 10,
      url: 'https://www.worldbank.org/en/news/press-release/2026/07/21/world-bank-support-improves-central-asia-water-management-and-conservation',
      focus: 'Connect shared river basins, ageing infrastructure and data sharing to domestic pressures and regional cooperation.',
    },
    {
      id: 'corridor', group: 'infrastructure', title: 'Trans-Caspian Transport Corridor', source: 'World Bank · 28 September 2026', minutes: 10,
      url: 'https://www.worldbank.org/en/news/press-release/2026/09/28/trans-caspian-transport-corridor-investments-spur-growth-and-create-millions-jobs',
      focus: 'Understand how investment, border procedures and delays affect the route. Treat modelled benefits as conditional projections.',
    },
    {
      id: 'power', group: 'infrastructure', title: 'Regional electricity trade and interconnection', source: 'World Bank · 22 January 2026', minutes: 10, optional: true,
      url: 'https://www.worldbank.org/en/news/press-release/2026/01/22/central-asia-regional-electricity-market-interconnectivity-and-trade-program',
      focus: 'Compare the planned regional electricity market with evidence of implementation. Consider realised electricity flows and outage trends.',
    },
    {
      id: 'embraer', group: 'security', title: 'Embraer presents the first C-390 for Uzbekistan', source: 'Janes · 10 September 2026 event', minutes: 15,
      url: 'https://www.janes.com/defence-intelligence-insights/defence-news/defence/embraer-presents-first-kcc-390-for-uzbekistan',
      focus: 'Separate an aircraft presentation from confirmed quantities, delivery and operational use. Explain what the report establishes.',
    },
    {
      id: 'products', group: 'janes-method', title: 'Country profiles and stability indicators', source: 'Janes', minutes: 10, optional: true,
      url: 'https://www.janes.com/defence-intelligence-datasets/country-cbrn-profiles',
      focus: 'Understand the political, military, economic, social, information and infrastructure framework and how profiles support current assessments.',
    },
    {
      id: 'tradecraft', group: 'janes-method', title: 'Misinformation and the role of the analyst', source: 'Janes', minutes: 10, optional: true,
      url: 'https://www.janes.com/defence-intelligence-insights/defence-and-national-security-analysis/misinformation-and-disinformation-the-role-of-the-intelligence-analyst-in-a-post-truth-world',
      focus: 'Practise tracing a claim to its original source and checking whether other reporting is independently corroborated.',
    },
    {
      id: 'seerist', group: 'janes-method', title: 'Janes and Seerist on connecting events with context', source: 'Janes', minutes: 10, optional: true,
      url: 'https://www.janes.com/defence-intelligence-insights/defence-and-national-security-analysis/janes-x-seerist-military-and-risk-intelligence-in-one-workflow',
      focus: 'Explain how a country baseline helps a customer understand the significance of a new event.',
    },
  ],
  news: [
    {title: 'Eurasianet', url: 'https://eurasianet.org/'},
    {title: 'The Times of Central Asia', url: 'https://timesca.com/'},
    {title: 'Gazeta.uz', url: 'https://www.gazeta.uz/en/'},
  ],
  countries: [
    { id: 'kaz', name: 'Kazakhstan', politics: 'Compare Tokayev’s reforms with changes to executive power and elite networks after January 2022.', exposure: 'Track the implications of oil revenues and export route reliability.', security: 'Study how Kazakhstan maintains Russia ties alongside a wider range of partners.', watch: 'What would show that institutional reform has changed who can exercise power?', sources: ['kaz', 'kaz-politics', 'corridor'] },
    { id: 'kgz', name: 'Kyrgyzstan', politics: 'Use the Japarov–Tashiev split to update the earlier picture of presidential and security service power.', exposure: 'Consider how remittances, winter electricity and gold affect domestic stability.', security: 'Follow implementation of the Kyrgyz–Tajik border settlement.', watch: 'What evidence would show that the border agreement has reduced recurring disruptions?', sources: ['kgz', 'kgz-politics', 'borders'] },
    { id: 'tjk', name: 'Tajikistan', politics: 'Study personalised rule and the evidence for or against succession scenarios.', exposure: 'Trace how changes in migration and remittances could affect households and state revenues.', security: 'Separate domestic political risks from external risks associated with Afghanistan.', watch: 'Which signals would distinguish a change in succession plans from speculation?', sources: ['tjk', 'un', 'power'] },
    { id: 'tkm', name: 'Turkmenistan', politics: 'Identify the formal and informal roles of the two Berdimuhamedovs and assess the limits of reporting.', exposure: 'Track evidence of gas export diversification and dependence on existing buyers.', security: 'Understand the role of permanent neutrality and the limits of regional commitments.', watch: 'How would you verify a claim when data and independent reporting are scarce?', sources: ['tkm', 'overview', 'corridor'] },
    { id: 'uzb', name: 'Uzbekistan', politics: 'Compare economic and administrative reforms with the scope of political competition.', exposure: 'Relate electricity reliability and new investment to the reform agenda.', security: 'Consider whether new partnerships represent diversification in a specific sector.', watch: 'What follow-up evidence would show that the C-390 presentation changed transport capacity?', sources: ['uzb', 'power', 'embraer'] },
  ],
  briefs: [
    { id: 'security', title: 'External security relationships', focus: 'Compare two countries. Explain where Russia retains influence and where new partners already change the picture.', sources: ['russia', 'china', 'embraer'] },
    { id: 'domestic', title: 'Domestic political change', focus: 'Choose Kazakhstan or Kyrgyzstan. Distinguish a documented institutional change from a judgment about consolidation or succession.', sources: ['kaz-politics', 'kgz-politics'] },
    { id: 'infrastructure', title: 'Economic or infrastructure risk', focus: 'Pick one topic such as water, power or transport. Identify who is exposed and what evidence would show implementation.', sources: ['water', 'power', 'corridor'] },
  ],
  opening: 'My research focuses on political instability and how governments manage risks. One project taught me to evaluate competing sources and explain uncertainty. I’m interested in applying that experience to country profiles and timely risk assessments at Janes. I’d bring comparative research skills and develop deeper knowledge of the region.',
  questions: [
    { title: 'Tell me about yourself and what attracted you to this role.', probe: 'What specifically interests you about a Janes country intelligence product?', coach: 'Start with political instability and comparative research. Connect one example to keeping country profiles current and assessing emerging risks. Aim for 60–90 seconds.' },
    { title: 'Why are you moving from academia into intelligence analysis now?', probe: 'What interests you about the day-to-day work of an analyst after an associate professorship?', coach: 'Explain the work you want to do, the value it has for a reader and why the role’s pace and editorial work appeal to you. Use your own reasons.' },
    { title: 'Which experience best prepares you for Central Asia and CIS coverage?', probe: 'Where do you need to develop your knowledge, and what have you done so far?', coach: 'Distinguish direct experience in Russia and any direct Central Asia work from comparative research skills. Give one country distinction and a source you use.' },
    { title: 'Tell me about a time you had to assess conflicting or unreliable evidence.', probe: 'What did you personally check, and how did it affect the result?', coach: 'Choose a real example. Identify the conflicting claims and verification step, then say what you changed or qualified.' },
    { title: 'How have you managed competing deadlines or responded to substantive feedback?', probe: 'What would you do differently now?', coach: 'Show how you prioritised, kept the work accurate and responded to colleagues. Give a concrete result.' },
    { title: 'How do you use Russian in research, and where would you need support?', probe: 'Describe one regional development you would monitor and why.', coach: 'Describe tasks you can actually do. For the regional follow-up, give a judgment, dated evidence, uncertainty and a watch indicator.' },
    { title: 'What is your current situation and when could you start?', probe: 'What working arrangement in Croydon is feasible for you, and what would you need to clarify?', coach: 'Prepare exact facts about current commitments, start date, office attendance and work permission. Ask about the salary range if relevant.' },
    { title: 'What would you like to ask me?', probe: 'Close with a sentence about your interest and ask about the next stage.', coach: 'Choose up to three questions about priorities, the balance of outputs or the next stage. Ask about practical arrangements that affect your decision.' },
  ],
  rubric: [
    ['motivation', 'Motivation for the move'], ['role', 'Understanding of Janes and the role'],
    ['evidence', 'Evidence and personal contribution'], ['delivery', 'Concise delivery'],
    ['calibration', 'Regional, language and evidence judgment'], ['practical', 'Practical readiness'],
  ],
  exercise: {
    title: 'Conflicting reports of a border crossing closure',
    packet: [
      ['08:10', 'A new social media account claims that a fictional road crossing in Central Asia has been closed indefinitely. It posts a photograph of stopped lorries.'],
      ['08:18', 'Three websites repeat the post. Each cites the same account and provides no original reporting.'],
      ['08:25', 'The road authority publishes a notice of routine resurfacing nearby and a planned restriction from 09:00 to 11:00. The notice gives no status update on the crossing.'],
      ['08:35', 'A local reporter quotes one driver describing a delay. The location and reason are unverified.'],
      ['09:00', 'The photograph appears in a dated flood-relief article about a different road.'],
    ],
    instructions: 'Take 12 minutes to write 150–180 words for an editor as of 09:05. State what is supported, explain the uncertainty and recommend an alert, monitoring note or further checking. Give three verification priorities. Then deliver the assessment in two minutes.',
    review: 'The photograph does not substantiate the allegation. The three articles share one source. The scheduled works and the driver’s account may explain a local delay, but neither establishes a closure. Prioritise a current notice from the crossing operator, a separately reported observation and the time and location of the delay. Record the reported claim, its provenance, timing and verification status. Say what evidence would justify an update.',
  },
  notes: [
    ['opening', 'Opening and motivation', 'Why Janes, why this move now, and one example that shows the fit.'],
    ['evidence', 'Conflicting evidence', 'The question, your checks, what changed and why it matters for the role.'],
    ['data', 'Data and organisation', 'A real dataset, your contribution, validation and the result.'],
    ['deadline', 'A difficult deadline', 'Priorities, how you protected accuracy and what you delivered.'],
    ['feedback', 'Collaboration and feedback', 'The substantive disagreement, your response and what improved.'],
    ['region', 'Regional assessment', 'Judgment, two dated facts, uncertainty and what would change your view.'],
    ['practical', 'Language and practical details', 'Russian tasks you can perform, current commitments, start date, Croydon, work permission and pay expectations.'],
    ['questions', 'Questions for the recruiter', 'First three months, balance of work, office pattern, salary range or next stage.'],
  ],
};
