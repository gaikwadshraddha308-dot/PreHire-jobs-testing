window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.prep = {
  aptitude: {
    label: 'Aptitude',
    description: 'Quantitative shortcuts, logical reasoning, probability, and speed math for placement OAs.',
    notes: [
      {
        id: 'apt-note-1',
        title: 'Percentages, Profit & Loss, and Ratio Shortcuts',
        readTime: '6 min read',
        level: 'High Frequency',
        summary: 'Convert percentages to fractions for instant mental math in TCS NQT, Accenture, and Deloitte OAs.',
        points: [
          'Key fraction conversions: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.',
          'Successive percentage change of a% and b%: Net % = a + b + (ab / 100).',
          'If price rises by x%, consumption reduction needed to keep expenditure constant = [x / (100 + x)] × 100%.',
          'Markup & Discount relation: (100 + Profit%) / (100 − Discount%) = Marked Price / Cost Price.'
        ],
        snippet: 'Example: A shopkeeper marks goods 25% above CP and gives 12% discount.\nNet Profit% = 25 - 12 - (25 * 12)/100 = 13 - 3 = 10%.'
      },
      {
        id: 'apt-note-2',
        title: 'Time, Work, Pipes & Relative Speed',
        readTime: '7 min read',
        level: 'Core Topic',
        summary: 'Use the LCM total-work method instead of fractions to solve multi-worker problems in under 30 seconds.',
        points: [
          'Assume Total Work = LCM of individual days. Efficiency = Total Work / Days.',
          'Chain rule: (M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2.',
          'Average speed over equal distances with speeds u and v = 2uv / (u + v) (Harmonic Mean).',
          'Relative speed: Opposite directions = (u + v); Same direction = |u − v|. Convert km/h to m/s by multiplying × 5/18.'
        ],
        snippet: 'Example: A takes 12 days, B takes 15 days.\nLCM(12, 15) = 60 units. Efficiency: A = 5/day, B = 4/day.\nTogether = 60 / (5 + 4) = 6.67 days.'
      },
      {
        id: 'apt-note-3',
        title: 'Permutations, Combinations & Probability',
        readTime: '8 min read',
        level: 'High Weightage',
        summary: 'Master arrangement vs selection, circular permutations, and Bayes-free conditional counting.',
        points: [
          'Selection: nCr = n! / (r!(n−r)!). Arrangement: nPr = n! / (n−r)!.',
          'Circular permutations of n distinct items = (n − 1)! (or (n−1)!/2 if clockwise/anticlockwise match).',
          'Number of non-negative integer solutions to x1 + x2 + ... + xr = n is (n + r − 1)C(r − 1).',
          'Probability of "at least one" = 1 − P(none).'
        ],
        snippet: 'Example: Ways to arrange "LEADER" so vowels (E, A, E) stay together:\nTreat (EAE) as 1 block + L, D, R = 4! ways.\nInternal arrangement of EAE = 3!/2! = 3.\nTotal = 24 × 3 = 72.'
      }
    ],
    quizzes: [
      {
        id: 'apt-q1',
        topic: 'Percentages',
        question: 'If the price of petrol increases by 25%, by what percentage must a motorist reduce consumption so expenditure remains unchanged?',
        options: ['25%', '20%', '16.67%', '22.5%'],
        answerIndex: 1,
        explanation: 'Required reduction = [25 / (100 + 25)] × 100 = (25 / 125) × 100 = 20%.'
      },
      {
        id: 'apt-q2',
        topic: 'Time & Work',
        question: 'A can finish a task in 10 days and B in 15 days. They work together for 4 days, then A leaves. In how many more days will B finish the rest?',
        options: ['3 days', '4 days', '5 days', '6 days'],
        answerIndex: 2,
        explanation: 'Total work = LCM(10, 15) = 30 units. A = 3/day, B = 2/day. In 4 days together = 4 × 5 = 20 units. Remaining = 10 units. B finishes in 10 / 2 = 5 days.'
      },
      {
        id: 'apt-q3',
        topic: 'Time & Distance',
        question: 'A train 180 m long crosses a platform 220 m long in 20 seconds. What is the speed of the train in km/h?',
        options: ['64 km/h', '72 km/h', '80 km/h', '54 km/h'],
        answerIndex: 1,
        explanation: 'Total distance = 180 + 220 = 400 m. Speed = 400 / 20 = 20 m/s = 20 × (18/5) = 72 km/h.'
      },
      {
        id: 'apt-q4',
        topic: 'Probability',
        question: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum greater than 9?',
        options: ['1/6', '1/9', '5/36', '1/12'],
        answerIndex: 0,
        explanation: 'Sums > 9 are 10 {(4,6),(5,5),(6,4)}, 11 {(5,6),(6,5)}, and 12 {(6,6)} = 6 favorable outcomes out of 36. Probability = 6/36 = 1/6.'
      },
      {
        id: 'apt-q5',
        topic: 'Logical Reasoning',
        question: 'Find the next number in the series: 3, 8, 18, 38, 78, ?',
        options: ['148', '156', '158', '162'],
        answerIndex: 2,
        explanation: 'Pattern: ×2 + 2 at each step. 3×2+2=8, 8×2+2=18, 18×2+2=38, 38×2+2=78, 78×2+2 = 158.'
      }
    ]
  },

  dsa: {
    label: 'DSA',
    description: 'Complexity intuition, core algorithmic patterns, and interview-ready problem-solving templates.',
    notes: [
      {
        id: 'dsa-note-1',
        title: 'Time & Space Complexity + Constraints Cheat Sheet',
        readTime: '5 min read',
        level: 'Must Know',
        summary: 'Infer the expected algorithm directly from input size N in online coding assessments.',
        points: [
          'N <= 18: O(2^N) or O(N!) — Backtracking, Bitmask DP.',
          'N <= 500: O(N^3) — Floyd-Warshall, Interval DP.',
          'N <= 5,000: O(N^2) — Nested loops, 2D DP.',
          'N <= 10^5 to 10^6: O(N log N) or O(N) — Sorting, Binary Search, Two Pointers, Sliding Window, Hashing, Heaps.',
          'N >= 10^9: O(log N) or O(1) — Binary Search on Answer, Math, Matrix Exponentiation.'
        ],
        snippet: 'Rule of thumb: 10^8 simple operations ≈ 1 second in C++/Java.'
      },
      {
        id: 'dsa-note-2',
        title: 'Sliding Window & Two Pointers Pattern',
        readTime: '6 min read',
        level: 'Interview Favorite',
        summary: 'Turn O(N^2) subarray/substring checks into O(N) linear scans using monotonic window invariants.',
        points: [
          'Fixed window: Maintain window size k by adding right element and removing (right − k) element.',
          'Variable window (all positive numbers / frequency constraint): Expand right; while constraint violated, shrink left.',
          'Prefix Sum + HashMap handles subarrays with negative numbers (where sliding window fails!).'
        ],
        snippet: 'int l = 0, ans = 0;\nfor (int r = 0; r < n; r++) {\n  add(nums[r]);\n  while (invalid()) { remove(nums[l++]); }\n  ans = max(ans, r - l + 1);\n}'
      },
      {
        id: 'dsa-note-3',
        title: 'Graphs: BFS, DFS, Topological Sort & Shortest Paths',
        readTime: '8 min read',
        level: 'High Weightage',
        summary: 'Pick the exact graph traversal or shortest-path algorithm based on edge weights and cycles.',
        points: [
          'Unweighted shortest path -> BFS with O(V + E).',
          'Cycle detection in Directed Graph -> 3-color DFS (visiting/visited) or Kahn’s BFS Topological Sort.',
          'Non-negative weighted shortest path -> Dijkstra’s Algorithm using Min-Heap in O((V + E) log V).',
          'Negative weights -> Bellman-Ford O(V·E). All-pairs shortest path -> Floyd-Warshall O(V^3).'
        ],
        snippet: 'Kahn’s Algorithm: Push all nodes with indegree == 0 to queue.\nPop u, append to topo order, decrement indegree[v]; if 0, push v.\nIf topo.size() < V, a cycle exists.'
      }
    ],
    quizzes: [
      {
        id: 'dsa-q1',
        topic: 'Complexity',
        question: 'What is the worst-case time complexity of inserting N elements one by one into an initially empty binary heap (without heapify)?',
        options: ['O(N)', 'O(N log N)', 'O(log N)', 'O(N^2)'],
        answerIndex: 1,
        explanation: 'Each insertion takes O(log N) in the worst case, so N sequential insertions take O(N log N). Building a heap bottom-up from an array takes O(N).'
      },
      {
        id: 'dsa-q2',
        topic: 'Trees',
        question: 'Which traversal of a Binary Search Tree (BST) always visits nodes in non-decreasing sorted order?',
        options: ['Preorder', 'Postorder', 'Inorder', 'Level Order'],
        answerIndex: 2,
        explanation: 'Inorder traversal visits Left -> Root -> Right, yielding sorted order for any valid BST.'
      },
      {
        id: 'dsa-q3',
        topic: 'Graphs',
        question: 'Which algorithm fails if a graph contains negative-weight edges even without negative cycles?',
        options: ['Bellman-Ford', 'Dijkstra’s Algorithm', 'Floyd-Warshall', 'BFS'],
        answerIndex: 1,
        explanation: 'Dijkstra greedily finalizes the closest unvisited node assuming path weights only increase; a negative edge later can violate that assumption.'
      },
      {
        id: 'dsa-q4',
        topic: 'Hashing',
        question: 'Why does Prefix Sum + HashMap work for "Subarray Sum Equals K" when Sliding Window does not?',
        options: [
          'HashMap uses less memory than two pointers',
          'Array may contain negative numbers and zeros so expanding/shrinking is non-monotonic',
          'Sliding window only works on sorted arrays',
          'Prefix sum runs in O(log N) time'
        ],
        answerIndex: 1,
        explanation: 'With negative numbers, increasing the window can decrease the sum and shrinking can increase it, breaking sliding window monotonicity.'
      },
      {
        id: 'dsa-q5',
        topic: 'Dynamic Programming',
        question: 'In 0/1 Knapsack with N items and capacity W, what is the space complexity after standard 1D rolling-array optimization?',
        options: ['O(N · W)', 'O(N + W)', 'O(W)', 'O(1)'],
        answerIndex: 2,
        explanation: 'Iterating capacity backwards from W down to weight[i] allows computing DP in a single 1D array of size O(W).'
      }
    ]
  },

  technical: {
    label: 'Technical (CS Core)',
    description: 'Operating Systems, DBMS & SQL, Computer Networks, and OOPs concepts asked in technical rounds.',
    notes: [
      {
        id: 'tech-note-1',
        title: 'Operating Systems: Processes, Threads & Deadlocks',
        readTime: '7 min read',
        level: 'Core CS',
        summary: 'Understand context switching, synchronization primitives, and Coffman deadlock conditions.',
        points: [
          'Process vs Thread: Processes have isolated virtual address spaces; threads share code, data, and heap but have separate stacks & registers.',
          'Deadlock requires all 4 Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
          'Virtual Memory: Page Fault happens when a referenced page is not in physical RAM; handled by OS via page replacement (LRU, FIFO, Optimal).',
          'Thrashing occurs when the system spends more time paging in/out than executing instructions.'
        ],
        snippet: 'Mutex vs Semaphore:\n- Mutex has ownership (only locking thread unlocks it) for mutual exclusion.\n- Semaphore is a signaling counter (binary or counting) with wait() and signal().'
      },
      {
        id: 'tech-note-2',
        title: 'DBMS: Normalization, ACID & Indexing',
        readTime: '8 min read',
        level: 'Very High Frequency',
        summary: 'Master transactions, isolation levels, B+ Trees, and SQL query patterns.',
        points: [
          'ACID: Atomicity (all or nothing), Consistency (valid state invariants), Isolation (concurrent txns don’t corrupt), Durability (persisted after commit).',
          'Normal Forms: 1NF (atomic values), 2NF (no partial dependency on composite key), 3NF (no transitive dependency), BCNF (every determinant is a superkey).',
          'B+ Tree Indexing: All data pointers sit at leaf nodes linked sequentially, making range queries fast and keeping internal nodes compact.'
        ],
        snippet: '-- Second highest salary in SQL:\nSELECT MAX(salary) FROM Employees\nWHERE salary < (SELECT MAX(salary) FROM Employees);'
      },
      {
        id: 'tech-note-3',
        title: 'Computer Networks & OOPs Essentials',
        readTime: '6 min read',
        level: 'Core CS',
        summary: 'HTTP/TCP lifecycle, DNS resolution, and the 4 pillars of Object-Oriented Programming.',
        points: [
          'TCP 3-Way Handshake: SYN -> SYN-ACK -> ACK. Provides reliable, ordered byte stream via sequence numbers & congestion control.',
          'TCP vs UDP: TCP is connection-oriented & reliable (HTTP, SSH); UDP is connectionless & low-overhead (DNS, video streaming, gaming).',
          'HTTP Status Codes: 200 OK, 201 Created, 301/302 Redirect, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error.',
          'OOPs: Encapsulation, Abstraction, Inheritance, Polymorphism (Compile-time = overloading; Runtime = virtual/overriding).'
        ],
        snippet: 'Browser URL flow: DNS lookup -> TCP handshake -> TLS handshake (HTTPS) -> HTTP GET -> Server response -> DOM/CSSOM render.'
      }
    ],
    quizzes: [
      {
        id: 'tech-q1',
        topic: 'DBMS',
        question: 'Which normal form eliminates transitive dependencies of non-prime attributes on a candidate key?',
        options: ['1NF', '2NF', '3NF', '4NF'],
        answerIndex: 2,
        explanation: '3NF removes transitive dependencies (A -> B -> C where A is candidate key and B, C are non-prime).'
      },
      {
        id: 'tech-q2',
        topic: 'Operating Systems',
        question: 'Which of the following is NOT one of the 4 necessary conditions for a deadlock?',
        options: ['Mutual Exclusion', 'Circular Wait', 'Preemptive Scheduling', 'Hold and Wait'],
        answerIndex: 2,
        explanation: 'The 4 Coffman conditions are Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.'
      },
      {
        id: 'tech-q3',
        topic: 'Computer Networks',
        question: 'Which HTTP status code means the user is authenticated, but lacks permission to access the requested resource?',
        options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '409 Conflict'],
        answerIndex: 1,
        explanation: '401 indicates missing/invalid authentication, while 403 Forbidden means identity is known but authorization is denied.'
      },
      {
        id: 'tech-q4',
        topic: 'SQL',
        question: 'What is the main difference between WHERE and HAVING clauses in SQL?',
        options: [
          'HAVING is faster than WHERE in all queries',
          'WHERE filters rows before GROUP BY; HAVING filters aggregated groups after GROUP BY',
          'WHERE can use COUNT() and SUM(), HAVING cannot',
          'They are identical synonyms'
        ],
        answerIndex: 1,
        explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters grouped rows using aggregate functions.'
      },
      {
        id: 'tech-q5',
        topic: 'OOPs',
        question: 'Runtime polymorphism in Java or C++ is achieved through:',
        options: ['Method Overloading', 'Constructor Chaining', 'Method Overriding (Dynamic Dispatch)', 'Static Methods'],
        answerIndex: 2,
        explanation: 'Method overriding (using virtual functions in C++ or instance methods in Java) resolves the target method at runtime based on the actual object type.'
      }
    ]
  },

  hr: {
    label: 'HR & Behavioral',
    description: 'STAR storytelling templates, common HR questions, leadership principles, and smart questions to ask interviewers.',
    notes: [
      {
        id: 'hr-note-1',
        title: 'The STAR Framework & "Tell Me About Yourself"',
        readTime: '5 min read',
        level: 'Round 1 Opener',
        summary: 'Deliver a crisp 60–90 second introduction and structured behavioral stories with measurable impact.',
        points: [
          'Introduction Formula (Present -> Past -> Future): Current role/degree + 2 strongest technical highlights/projects + why this company/role.',
          'STAR stands for: Situation (10%), Task (15%), Action (55% — what YOU did), Result (20% — numbers/metrics/learning).',
          'Avoid "we did" when describing your individual engineering contribution; use "I designed / I benchmarked / I resolved".'
        ],
        snippet: 'Sample opener: "I am a final-year CS student focusing on backend systems and DSA. Recently I built a distributed URL shortener handling 2k req/s with Redis caching, and interned on a React/Node dashboard that cut report latency by 40%. I’m excited about your SDE role because..."'
      },
      {
        id: 'hr-note-2',
        title: 'Handling Tough HR Questions (Weakness, Conflict, Relocation)',
        readTime: '6 min read',
        level: 'Essential',
        summary: 'Turn tricky HR questions into evidence of self-awareness, ownership, and team maturity.',
        points: [
          'Greatest Weakness: Pick a real, non-fatal skill gap (e.g., over-engineering early drafts or public speaking) AND show concrete steps you took to improve it.',
          'Team Conflict: Never blame teammates personally. Focus on technical trade-offs, data/benchmarks used to align, and the final team outcome.',
          'Why this company?: Mention specific products, engineering culture, scale, or tech stack—not just "good brand and salary".'
        ],
        snippet: 'Good questions to ask the interviewer at the end:\n1. "What does success look like in the first 90 days for this role?"\n2. "What is the biggest technical bottleneck the team is tackling this quarter?"'
      }
    ],
    quizzes: [
      {
        id: 'hr-q1',
        topic: 'Behavioral',
        question: 'In a STAR behavioral answer, which section should take the majority (~50–60%) of your speaking time?',
        options: ['Situation background', 'Task description', 'Your specific Actions & decisions', 'Company history'],
        answerIndex: 2,
        explanation: 'Interviewers evaluate your personal ownership, reasoning, and execution—so Actions should be the core of your answer.'
      },
      {
        id: 'hr-q2',
        topic: 'Self-Awareness',
        question: 'What is the strongest way to answer "What is your biggest weakness?"',
        options: [
          'Say "I am a perfectionist who works too hard"',
          'Claim you have no weaknesses',
          'Share a genuine growth area plus concrete systems you built to improve it',
          'Mention a core requirement of the job you cannot do at all'
        ],
        answerIndex: 2,
        explanation: 'Clichés like "I work too hard" feel rehearsed. Sharing a real area and measurable progress shows maturity and coachability.'
      },
      {
        id: 'hr-q3',
        topic: 'Teamwork',
        question: 'When asked about a disagreement with a teammate or manager, what signals strong engineering ownership?',
        options: [
          'Saying you never disagree with anyone',
          'Complaining that your teammate refused to listen',
          'Explaining how you compared options with data/prototypes and aligned on the best user outcome',
          'Going straight to HR on minor code style differences'
        ],
        answerIndex: 2,
        explanation: 'Data-driven disagreement, empathy, and commitment after a decision are key traits in Amazon LPs and Google Googleyness rounds.'
      },
      {
        id: 'hr-q4',
        topic: 'Closing',
        question: 'At the end of an HR or Hiring Manager interview when asked "Do you have any questions for us?", you should:',
        options: [
          'Say "No, everything was clear"',
          'Ask thoughtful questions about team roadmap, onboarding, or engineering challenges',
          'Immediately ask about vacation days before finishing round 1',
          'Ask how much you scored in the interview'
        ],
        answerIndex: 1,
        explanation: 'Thoughtful questions show genuine interest and help you evaluate the team’s engineering culture.'
      },
      {
        id: 'hr-q5',
        topic: 'Adaptability',
        question: 'If an interviewer asks whether you are comfortable relocating or learning a new tech stack, what is the best response?',
        options: [
          'Refuse immediately without hearing team details',
          'Express openness to adapt to business needs and highlight a time you quickly ramped up on a new tool',
          'Say you only work in one programming language',
          'Change the topic to compensation'
        ],
        answerIndex: 1,
        explanation: 'Demonstrating adaptability backed by a past fast-learning example reassures hiring managers—especially for fresher roles.'
      }
    ]
  }
};
