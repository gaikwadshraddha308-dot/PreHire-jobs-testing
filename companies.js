window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.companies = [
  {
    id: 'comp-tcs',
    name: 'TCS (NQT — Ninja, Digital & Prime)',
    short: 'TC',
    category: 'Service & Enterprise Tech',
    roles: 'Ninja (₹3.36 LPA) • Digital (₹7.0 LPA) • Prime (₹9.0 LPA)',
    difficulty: 'Easy – Moderate',
    eligibility: {
      academics: 'Minimum 60% or 6.0 CGPA in 10th, 12th, Diploma, and Graduation/PG',
      backlogs: 'Up to 1 active backlog allowed during test (must be cleared before joining)',
      gap: 'Maximum 24 months overall academic gap with valid reason',
      branches: 'B.E./B.Tech/M.E./M.Tech/MCA/M.Sc (all engineering streams)',
      age: '18 to 28 years'
    },
    pattern: [
      { round: 'Foundation: Numerical Ability', questions: '20 Qs', duration: '25 mins', notes: 'Mandatory; no negative marking' },
      { round: 'Foundation: Verbal Ability', questions: '25 Qs', duration: '25 mins', notes: 'Reading comprehension, grammar, para-jumbles' },
      { round: 'Foundation: Reasoning Ability', questions: '20 Qs', duration: '25 mins', notes: 'Arrangements, syllogisms, coding-decoding' },
      { round: 'Advanced: Quant & Reasoning', questions: '15 Qs', duration: '25 mins', notes: 'Higher difficulty; decides Digital/Prime shortlisting' },
      { round: 'Advanced: Coding', questions: '2 Programs', duration: '90 mins', notes: '1 Easy-Medium (Array/String) + 1 Medium-Hard (DP/Graph/Math)' },
      { round: 'Interviews (TR + MR + HR)', questions: '1–2 Rounds', duration: '30–50 mins', notes: 'Resume projects, SQL/OOPs, live coding, HR fit' }
    ],
    syllabus: {
      'Quantitative & Reasoning': ['Percentages, Profit & Loss', 'Time, Speed & Distance', 'Permutations & Probability', 'Number System & Divisibility', 'Seating Arrangement & Blood Relations', 'Data Interpretation'],
      'Verbal Ability': ['Reading Comprehension', 'Error Spotting & Tenses', 'Sentence Completion', 'Cloze Passage', 'Para-jumbles'],
      'Coding & CS Core': ['Arrays, Strings, Sliding Window', 'Number Theory (GCD, Primes, Base conversion)', 'Stacks, Queues, Recursion', 'SQL Queries & Joins', 'OOPs & SDLC basics']
    },
    tips: [
      'Passing at least 1.5–2 coding problems in Advanced Coding strongly boosts Prime interview chances.',
      'Sectional time is strictly locked in TCS NQT—do not leave easy questions unattempted since there is no negative marking.'
    ]
  },
  {
    id: 'comp-accenture',
    name: 'Accenture (ASE & AASE)',
    short: 'AC',
    category: 'Consulting & Tech',
    roles: 'ASE (₹4.5 LPA) • AASE (₹6.5 LPA)',
    difficulty: 'Easy – Moderate',
    eligibility: {
      academics: 'No strict percentage cutoff in most drives (6.5+ CGPA recommended)',
      backlogs: 'Zero active backlogs at the time of application & onboarding',
      gap: 'Maximum 1 year gap in education (post-10th)',
      branches: 'All B.E./B.Tech, MCA, M.Sc (CS/IT)',
      age: 'Recent graduates (0–11 months experience)'
    },
    pattern: [
      { round: 'Stage 1: Cognitive & Technical', questions: '90 Qs', duration: '90 mins', notes: 'Elimination round: English, Critical Reasoning, Abstract Reasoning, Pseudocode, Cloud, MS Office/Networking' },
      { round: 'Stage 2: Coding Assessment', questions: '2 Programs', duration: '45 mins', notes: 'Only for Stage 1 qualifiers; Python/Java/C/C++' },
      { round: 'Stage 3: Communication Assessment', questions: '6 Sections', duration: '20–30 mins', notes: 'Non-elimination AI voice test: reading, repeating, storytelling' },
      { round: 'Stage 4: Technical + HR Interview', questions: '15–25 mins', duration: 'Single Panel', notes: 'Projects, internships, situational HR questions' }
    ],
    syllabus: {
      'Cognitive & Aptitude': ['Abstract Pattern Recognition', 'Syllogisms & Flowcharts', 'Verbal Grammar & Comprehension', 'Critical Thinking'],
      'Technical MCQs': ['Pseudocode Tracing (Loops, Bitwise, Recursion)', 'Cloud Computing Basics (IaaS/PaaS/SaaS)', 'Networking & Security Basics', 'MS Office & Common OS concepts'],
      'Coding & Interview': ['String Manipulation & Palindromes', 'Array Frequency / Two Pointers', 'Final Year Project Architecture', 'Teamwork & Adaptability HR scenarios']
    },
    tips: [
      'Pseudocode questions heavily test bitwise operators (&, |, ^, <<, >>) and recursive dry-runs.',
      'Speak clearly in a quiet room with a good headset during the Communication Assessment.'
    ]
  },
  {
    id: 'comp-infosys',
    name: 'Infosys (SE, DSE & Specialist Programmer)',
    short: 'IN',
    category: 'Service & Product Engineering',
    roles: 'SE (₹3.6 LPA) • DSE (₹6.25 LPA) • SP (₹9.5 LPA)',
    difficulty: 'Moderate – Hard (SP)',
    eligibility: {
      academics: '60%+ in 10th & 12th; 6.0–6.5+ CGPA in graduation depending on role',
      backlogs: 'No active backlogs',
      gap: 'Up to 2 years gap permitted',
      branches: 'B.E./B.Tech/M.E./M.Tech/MCA/M.Sc (CS/IT/ECE/EEE)',
      age: 'Freshers'
    },
    pattern: [
      { round: 'SE Test: Reasoning, Tech, Verbal, Pseudocode, Puzzle', questions: '54 Qs', duration: '100 mins', notes: 'Sectional cutoffs apply; puzzles carry high weightage' },
      { round: 'SP / DSE (HackWithInfy) Coding', questions: '3 Programs', duration: '180 mins', notes: '1 Easy-Medium, 1 Medium, 1 Hard (DP/Graphs/Greedy)' },
      { round: 'SP / DSE Technical Interview', questions: '1 Round', duration: '45–60 mins', notes: 'Live coding, DBMS, OS, System Design basics, project deep dive' }
    ],
    syllabus: {
      'SE Aptitude & Puzzles': ['Cryptarithmetic & Number Puzzles', 'Data Sufficiency', 'Syllogisms & Seating', 'Pseudocode & SQL output'],
      'SP / DSE Coding': ['Dynamic Programming (Knapsack, LIS, Grid)', 'Greedy & Intervals', 'Graphs (BFS/DFS, Shortest Path)', 'Trees & Sliding Window'],
      'Core CS': ['DBMS Normalization & ACID', 'OS Scheduling & Deadlocks', 'OOPs & REST API Design']
    },
    tips: [
      'Solving 2 full problems in HackWithInfy usually unlocks DSE; 2.5–3 problems unlocks Specialist Programmer.',
      'Practice Infosys-style number grid puzzles for the standard SE track.'
    ]
  },
  {
    id: 'comp-amazon',
    name: 'Amazon (SDE-1 & SDE Intern)',
    short: 'AM',
    category: 'FAANG / Product Tech',
    roles: 'SDE Intern (₹1.1L/mo) • SDE-1 (₹18–26+ LPA)',
    difficulty: 'Hard',
    eligibility: {
      academics: '6.5–7.0+ CGPA (often relaxed off-campus with strong resume)',
      backlogs: 'Zero active backlogs',
      gap: 'No strict restriction for off-campus',
      branches: 'CS, IT, ECE, EE & Circuit branches (all branches off-campus)',
      age: '0–2 years experience for SDE-1'
    },
    pattern: [
      { round: 'Online Assessment (OA)', questions: '2 Coding + Workstyle', duration: '70 + 20 mins', notes: 'Medium-Hard DSA + Amazon Leadership Principles behavioral survey' },
      { round: 'Technical Interview 1', questions: '2 DSA Problems', duration: '60 mins', notes: 'Trees, Graphs, Sliding Window, Heaps + 10 min LP questions' },
      { round: 'Technical Interview 2', questions: '1–2 DSA + LLD', duration: '60 mins', notes: 'Clean OOP design (Parking Lot / Cache) + DSA + LPs' },
      { round: 'Bar Raiser Round', questions: 'DSA / Design + Deep LP', duration: '60 mins', notes: 'Tests long-term ownership, Customer Obsession, Dive Deep' }
    ],
    syllabus: {
      'DSA High Frequency': ['Trees & BST (LCA, Views, Diameter)', 'Graphs (Rotting Oranges, Course Schedule, Word Ladder)', 'Heaps & Intervals (Merge Intervals, Kth Largest)', 'Monotonic Stack & Sliding Window', 'Dynamic Programming (House Robber, Coin Change, Edit Distance)'],
      'Low-Level Design': ['LRU / LFU Cache', 'Parking Lot / Elevator System', 'SOLID Principles & Design Patterns (Singleton, Factory, Strategy)'],
      'Leadership Principles': ['Customer Obsession', 'Ownership', 'Dive Deep', 'Bias for Action', 'Have Backbone; Disagree and Commit']
    },
    tips: [
      'Prepare 2 distinct STAR stories per major Leadership Principle—Amazon weighs LPs equally with coding.',
      'Always discuss brute force first, state time/space complexity, and dry-run edge cases aloud.'
    ]
  },
  {
    id: 'comp-microsoft',
    name: 'Microsoft (SWE / SDE)',
    short: 'MS',
    category: 'Product Tech',
    roles: 'SWE Intern • SDE-1 (₹22–32+ LPA)',
    difficulty: 'Moderate – Hard',
    eligibility: {
      academics: '7.0–7.5+ CGPA on campus; open off-campus with strong projects/DSA',
      backlogs: 'No active backlogs',
      gap: 'Flexible',
      branches: 'B.E./B.Tech/M.Tech (CS/IT/ECE/Circuit)',
      age: '0–2 years'
    },
    pattern: [
      { round: 'Codility Online Assessment', questions: '2–3 Coding', duration: '90–110 mins', notes: 'Focuses heavily on clean edge cases & time complexity' },
      { round: 'Technical Round 1', questions: '2 Coding + Resume', duration: '45–60 mins', notes: 'Arrays, Linked Lists, Trees, Strings' },
      { round: 'Technical Round 2', questions: 'DSA + Core CS / LLD', duration: '45–60 mins', notes: 'OS concurrency, DBMS indexing, OOP design' },
      { round: 'AA (As Appropriate) Round', questions: 'Design + Behavioral', duration: '45–60 mins', notes: 'With Senior Engineering Manager/Principal' }
    ],
    syllabus: {
      'DSA Focus': ['Linked Lists & Pointers (Reverse K-group, Cycle, Copy Random)', 'Binary Trees & Traversals', 'Binary Search on Answer', 'Strings & Backtracking'],
      'Core CS': ['OS Threads, Semaphores & Virtual Memory', 'DBMS Transactions & Indexing', 'REST APIs & Caching']
    },
    tips: [
      'Codility does NOT show all hidden test cases—write your own stress/edge tests (empty array, negatives, duplicates, overflow).',
      'Clean modular helper functions impress Microsoft interviewers during live coding.'
    ]
  },
  {
    id: 'comp-google',
    name: 'Google (SWE University Grad)',
    short: 'GO',
    category: 'FAANG / Product Tech',
    roles: 'STEP / SWE Intern • SWE-L3 (₹30–45 LPA)',
    difficulty: 'Hard',
    eligibility: {
      academics: 'No strict CGPA cutoff off-campus; typically 7.5+ on campus',
      backlogs: 'Zero active backlogs at joining',
      gap: 'No strict barrier',
      branches: 'CS, IT, or equivalent practical software experience',
      age: 'University grads / 0–1 yr'
    },
    pattern: [
      { round: 'Online Coding Challenge', questions: '2 Medium-Hard', duration: '60–90 mins', notes: 'Graphs, DP, Greedy, Prefix Sums' },
      { round: 'Technical Round 1', questions: '1–2 Open-Ended DSA', duration: '45 mins', notes: 'Google Docs-style coding (no autocomplete/run)' },
      { round: 'Technical Round 2', questions: 'DSA + Follow-ups', duration: '45 mins', notes: 'Iterative constraint scaling (1D -> 2D -> streaming)' },
      { round: 'Technical Round 3', questions: 'Graphs / DP / Trees', duration: '45 mins', notes: 'Optimality proof & clean code structure' },
      { round: 'Googleyness & Leadership', questions: 'Behavioral', duration: '45 mins', notes: 'Ambiguity navigation, collaboration, ethics' }
    ],
    syllabus: {
      'DSA Core': ['Graphs (BFS, DFS, Union-Find, Topo Sort, Dijkstra)', 'Dynamic Programming (Tree DP, Grid DP, Subsequence)', 'Intervals, Heaps & Sweep Line', 'Tries & String Hashing', 'Binary Search on Answer'],
      'Coding Craft': ['Writing bug-free code without IDE execution', 'Manual trace on edge cases', 'Complexity trade-off analysis']
    },
    tips: [
      'Google questions often start intentionally ambiguous—ask clarifying questions about constraints, duplicates, and types first.',
      'Be ready for follow-up constraints ("What if data doesn’t fit in memory?" or "What if queries are online?").'
    ]
  },
  {
    id: 'comp-flipkart',
    name: 'Flipkart (SDE-1 & Grid)',
    short: 'FK',
    category: 'E-Commerce Product',
    roles: 'SDE-1 (₹18–26 LPA) • Frontend SDE',
    difficulty: 'Hard',
    eligibility: {
      academics: '6.5+ CGPA on campus; open to all engineering students via Flipkart GRiD',
      backlogs: 'None',
      gap: 'Flexible',
      branches: 'B.Tech/B.E./M.Tech/Dual Degree',
      age: '0–2 years'
    },
    pattern: [
      { round: 'OA / Flipkart GRiD Screening', questions: 'MCQs + 2–3 Coding', duration: '90 mins', notes: 'Algorithmic coding + CS fundamentals' },
      { round: 'Machine Coding Round', questions: '1 Complete App', duration: '90 + 30 min eval', notes: 'Build working CLI/in-memory system (e.g. Splitwise, Snake & Ladder, Ride Sharing)' },
      { round: 'Problem Solving & DS Round', questions: '2 DSA Problems', duration: '60 mins', notes: 'Trees, Graphs, Binary Search, DP' },
      { round: 'Hiring Manager Round', questions: 'Projects + Culture', duration: '45 mins', notes: 'Ownership, architecture choices, scalability' }
    ],
    syllabus: {
      'Machine Coding': ['Clean OOP & Service/Repository layering', 'In-memory DB modeling', 'Exception handling & extensible interfaces', 'Working demo script'],
      'PS / DS': ['Graphs & Shortest Paths', 'Trees & Recursion', 'Priority Queues & Sliding Window']
    },
    tips: [
      'In Flipkart Machine Coding, a clean, working, modular solution with sample test driver beats an unfinished over-engineered app.',
      'Participating in Flipkart GRiD is one of the best off-campus entry paths.'
    ]
  },
  {
    id: 'comp-goldman',
    name: 'Goldman Sachs (Engineering Analyst)',
    short: 'GS',
    category: 'FinTech & Quant',
    roles: 'Summer Analyst • New Analyst (₹18–24 LPA)',
    difficulty: 'Moderate – Hard',
    eligibility: {
      academics: '7.0+ CGPA on campus; open via Engineering Campus Hiring Program',
      backlogs: 'Zero active backlogs',
      gap: 'Flexible',
      branches: 'All B.E./B.Tech/M.Tech/Quant streams',
      age: 'Freshers / Pre-final year'
    },
    pattern: [
      { round: 'Aptitude + CS + Coding OA', questions: 'Quant + CS + 2 Coding', duration: '105 mins', notes: 'Probability/Puzzles carry strict cutoff + 2 DSA problems' },
      { round: 'Technical Round 1', questions: 'DSA + Puzzles', duration: '45 mins', notes: 'Arrays, DP, Probability puzzles' },
      { round: 'Technical Round 2', questions: 'CS Core + System/SQL', duration: '45 mins', notes: 'DBMS, Multithreading, Java/C++ internals' },
      { round: 'VP / Hiring Manager Round', questions: 'Projects + Behavioral', duration: '30–45 mins', notes: 'Risk mindset, ownership, financial tech interest' }
    ],
    syllabus: {
      'Quant & Puzzles': ['Bayes Theorem & Conditional Probability', 'Expectation & Dice/Card problems', 'Permutations & Combinatorics', 'Classic Brainteasers'],
      'Coding & Core': ['Arrays, Prefix Sums, Dynamic Programming', 'Java Collections / C++ STL internals', 'SQL Joins, Indexes & Concurrency']
    },
    tips: [
      'Goldman Sachs loves probability puzzles alongside DSA—practice expected value and conditional probability.',
      'Know your resume projects inside out, especially database schema and concurrency decisions.'
    ]
  },
  {
    id: 'comp-wipro',
    name: 'Wipro (Elite NLTH & Turbo)',
    short: 'WP',
    category: 'Service & Enterprise Tech',
    roles: 'Project Engineer (₹3.5 LPA) • Turbo (₹5.5–6.5 LPA)',
    difficulty: 'Easy – Moderate',
    eligibility: {
      academics: '60% or 6.0 CGPA in 10th, 12th, and Graduation',
      backlogs: 'No active backlogs at interview/joining',
      gap: 'Maximum 3 years education gap allowed',
      branches: 'B.E./B.Tech (All streams) / 5-yr Integrated M.Tech',
      age: 'Freshers (2025/2026 Batch)'
    },
    pattern: [
      { round: 'Aptitude (Quant + Logical + Verbal)', questions: '48 Qs', duration: '48 mins', notes: 'Sectional time limits; no negative marking' },
      { round: 'Written Communication (Essay)', questions: '1 Essay', duration: '20 mins', notes: '200–400 words; evaluated for grammar & structure' },
      { round: 'Online Coding', questions: '2 Programs', duration: '60 mins', notes: 'Strings, Arrays, Matrix, Basic Math' },
      { round: 'Business Discussion (Tech + HR)', questions: '1 Round', duration: '25–35 mins', notes: 'Resume, OOPs, SQL, communication check' }
    ],
    syllabus: {
      'Aptitude & Essay': ['Percentages, Ratios, Profit & Loss', 'Time & Work, Speed & Distance', 'Coding-Decoding, Blood Relations', 'Structured Essay Writing (Tech / Social topics)'],
      'Coding & Core': ['Array Rotation & Subarrays', 'String Parsing & Anagrams', 'Pattern Printing & GCD/LCM', 'OOPs & Basic SQL Joins']
    },
    tips: [
      'Avoid spelling typos and stay between 220–320 words in the Essay round—automated scoring penalizes short or off-topic essays.',
      'Solving both coding questions often upgrades candidates from Elite to Turbo.'
    ]
  },
  {
    id: 'comp-cognizant',
    name: 'Cognizant (GenC, GenC Elevate & GenC Next)',
    short: 'CZ',
    category: 'Service & Digital Engineering',
    roles: 'GenC (₹4.0 LPA) • GenC Elevate (₹4.25 LPA) • GenC Next (₹6.75 LPA)',
    difficulty: 'Easy – Moderate',
    eligibility: {
      academics: '60% or 6.0 CGPA throughout 10th, 12th, Diploma & UG',
      backlogs: 'Zero standing arrears',
      gap: 'Up to 2 years gap allowed',
      branches: 'B.E./B.Tech/M.E./M.Tech/MCA/M.Sc (CS/IT/Circuit)',
      age: 'Freshers'
    },
    pattern: [
      { round: 'Communication Assessment', questions: 'AI Voice Test', duration: '25 mins', notes: 'Reading, grammar, listening comprehension' },
      { round: 'Aptitude Assessment (GenC)', questions: 'Quant + Logical', duration: '60 mins', notes: 'Speed math, puzzles, data interpretation' },
      { round: 'Skill-Based Assessment (Elevate/Next)', questions: '2–3 Coding + SQL + Web/Cloud', duration: '120 mins', notes: 'Java/Python/C# coding + SQL queries + HTML/CSS/JS or Cloud MCQs' },
      { round: 'Technical + HR Interview', questions: '1–2 Rounds', duration: '30–45 mins', notes: 'Live coding in Java/Python + DBMS + project walkthrough' }
    ],
    syllabus: {
      'Aptitude': ['Data Interpretation & Number Series', 'Permutations & Probability', 'Logical Deductions'],
      'GenC Next Technical': ['Java / Python OOPs & Collections', 'SQL Joins, Group By & Subqueries', 'Strings, Arrays, Stacks & Recursion', 'SDLC & Cloud Fundamentals']
    },
    tips: [
      'GenC Next focuses heavily on SQL query writing and clean Java/Python collection usage.',
      'Keep your spoken English clear and steady during the initial Communication round.'
    ]
  },
  {
    id: 'comp-deloitte',
    name: 'Deloitte (NLA — Analyst / Associate)',
    short: 'DL',
    category: 'Consulting & Advisory Tech',
    roles: 'Analyst Trainee (₹4.5 LPA) • Associate Analyst (₹7.6 LPA)',
    difficulty: 'Moderate',
    eligibility: {
      academics: '60% or 6.5 CGPA in graduation; no active backlogs',
      backlogs: 'Zero active backlogs',
      gap: 'Maximum 1–2 years gap',
      branches: 'B.E./B.Tech/MCA/M.Sc (CS/IT/ECE/EEE)',
      age: 'Freshers'
    },
    pattern: [
      { round: 'Online Assessment (AMCAT/HirePro)', questions: 'Quant + Logical + Verbal + Tech', duration: '75 mins', notes: 'Includes CS fundamentals, DBMS, and pseudocode' },
      { round: 'Coding / Technical Section', questions: '2 Programs', duration: '45 mins', notes: 'Arrays, Strings, HashMaps (for Associate/Tech tracks)' },
      { round: 'JAM / Versant / Case Discussion', questions: '15–20 mins', notes: 'Communication clarity & structured thinking', duration: '20 mins' },
      { round: 'Technical + HR Interview', questions: '1–2 Rounds', duration: '35 mins', notes: 'Projects, SQL, situational leadership, client mindset' }
    ],
    syllabus: {
      'Aptitude & Verbal': ['Data Sufficiency & Syllogisms', 'Reading Comprehension & Para-jumbles', 'Profit/Loss & Probability'],
      'Technical & Consulting': ['SQL Queries & Normalization', 'Cloud, SDLC & Agile Basics', 'Strings & Array Problems', 'Client-scenario Behavioral Questions']
    },
    tips: [
      'Deloitte places strong emphasis on structured communication—practice explaining your final-year project clearly to a non-technical stakeholder.',
      'Brush up on DBMS normalization, Agile vs Waterfall, and basic SQL.'
    ]
  }
];
