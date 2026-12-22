window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.dsaTopics = [
  {
    id: 'arrays-hashing',
    title: 'Arrays, Prefix Sums & Hashing',
    description: 'Foundation of interviews: frequency maps, Kadane’s algorithm, prefix sums, and interval merging.',
    problems: [
      {
        id: 'dsa-1',
        title: 'Two Sum',
        difficulty: 'Easy',
        pattern: 'HashMap Lookup',
        companies: ['Amazon', 'Google', 'Microsoft', 'TCS'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'Store each visited value -> index in a hash map. For current element x, check if (target - x) already exists in the map.',
        pseudocode: 'map = {}\nfor i, x in enumerate(nums):\n  if (target - x) in map: return [map[target - x], i]\n  map[x] = i'
      },
      {
        id: 'dsa-2',
        title: 'Maximum Subarray (Kadane’s Algorithm)',
        difficulty: 'Medium',
        pattern: 'Kadane / Running Sum',
        companies: ['Amazon', 'Flipkart', 'Accenture'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'At every index, decide whether to extend the previous subarray (curr + x) or start fresh at x. Track global maximum.',
        pseudocode: 'curr = best = nums[0]\nfor x in nums[1:]:\n  curr = max(x, curr + x)\n  best = max(best, curr)'
      },
      {
        id: 'dsa-3',
        title: 'Subarray Sum Equals K',
        difficulty: 'Medium',
        pattern: 'Prefix Sum + HashMap',
        companies: ['Google', 'Facebook', 'Goldman Sachs'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'If prefix[j] - prefix[i] == k, then subarray (i..j] sums to k. Count occurrences of (currSum - k) seen so far, initialized with {0: 1}.',
        pseudocode: 'count = {0: 1}; pref = 0; ans = 0\nfor x in nums:\n  pref += x\n  ans += count.get(pref - k, 0)\n  count[pref] = count.get(pref, 0) + 1'
      },
      {
        id: 'dsa-4',
        title: 'Product of Array Except Self',
        difficulty: 'Medium',
        pattern: 'Prefix & Suffix Pass',
        companies: ['Amazon', 'Atlassian', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(1) extra',
        intuition: 'Compute left prefix products directly into output array, then sweep right-to-left with a single suffix accumulator.',
        pseudocode: 'res[0] = 1\nfor i in 1..n-1: res[i] = res[i-1] * nums[i-1]\nsuff = 1\nfor i in n-1..0: res[i] *= suff; suff *= nums[i]'
      },
      {
        id: 'dsa-5',
        title: 'Merge Intervals',
        difficulty: 'Medium',
        pattern: 'Sorting + Intervals',
        companies: ['Google', 'Amazon', 'Flipkart'],
        complexity: 'Time: O(N log N) • Space: O(N)',
        intuition: 'Sort intervals by start time. If current start <= last merged end, merge by taking max(end); otherwise push new interval.',
        pseudocode: 'sort(intervals, by=start)\nfor s, e in intervals:\n  if not out or out[-1][1] < s: out.append([s, e])\n  else: out[-1][1] = max(out[-1][1], e)'
      }
    ]
  },
  {
    id: 'two-pointers-window',
    title: 'Two Pointers & Sliding Window',
    description: 'Linear-time window expansion/contraction and sorted pair/triplet scans.',
    problems: [
      {
        id: 'dsa-6',
        title: '3Sum',
        difficulty: 'Medium',
        pattern: 'Sort + Two Pointers',
        companies: ['Amazon', 'Microsoft', 'Goldman Sachs'],
        complexity: 'Time: O(N^2) • Space: O(1) aux',
        intuition: 'Sort array. Fix i, skip duplicate nums[i], then run left/right two-pointer search for -nums[i] while skipping duplicates.',
        pseudocode: 'sort(nums)\nfor i in 0..n-3:\n  if i>0 and nums[i]==nums[i-1]: continue\n  l, r = i+1, n-1\n  while l < r: adjust l/r based on sum'
      },
      {
        id: 'dsa-7',
        title: 'Container With Most Water',
        difficulty: 'Medium',
        pattern: 'Greedy Two Pointers',
        companies: ['Amazon', 'Google', 'Flipkart'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'Start at both ends. Area is bounded by shorter line; moving the taller line cannot increase area, so always advance the shorter pointer.',
        pseudocode: 'l, r = 0, n-1\nwhile l < r:\n  ans = max(ans, min(h[l], h[r]) * (r - l))\n  if h[l] < h[r]: l += 1 else: r -= 1'
      },
      {
        id: 'dsa-8',
        title: 'Longest Substring Without Repeating Characters',
        difficulty: 'Medium',
        pattern: 'Variable Sliding Window',
        companies: ['Amazon', 'Microsoft', 'Infosys'],
        complexity: 'Time: O(N) • Space: O(min(N, Σ))',
        intuition: 'Track last seen index of each char. When char repeats inside current window [l..r], jump l directly to lastSeen[ch] + 1.',
        pseudocode: 'l = 0; last = {}\nfor r, ch in enumerate(s):\n  if ch in last and last[ch] >= l: l = last[ch] + 1\n  last[ch] = r\n  ans = max(ans, r - l + 1)'
      },
      {
        id: 'dsa-9',
        title: 'Trapping Rain Water',
        difficulty: 'Hard',
        pattern: 'Two Pointers / Monotonic Bound',
        companies: ['Amazon', 'Google', 'Goldman Sachs'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'Maintain leftMax and rightMax. If height[l] <= height[r], water at l is guaranteed bounded by leftMax - height[l].',
        pseudocode: 'l=0, r=n-1, lMax=0, rMax=0\nwhile l < r:\n  if h[l] <= h[r]: lMax = max(lMax, h[l]); ans += lMax - h[l]; l += 1\n  else: rMax = max(rMax, h[r]); ans += rMax - h[r]; r -= 1'
      }
    ]
  },
  {
    id: 'binary-search',
    title: 'Binary Search & Search on Answer',
    description: 'Rotated sorted arrays, lower/upper bounds, and monotonic predicate optimization.',
    problems: [
      {
        id: 'dsa-10',
        title: 'Search in Rotated Sorted Array',
        difficulty: 'Medium',
        pattern: 'Modified Binary Search',
        companies: ['Microsoft', 'Amazon', 'Flipkart'],
        complexity: 'Time: O(log N) • Space: O(1)',
        intuition: 'At any mid, at least one half [l..mid] or [mid..r] is strictly sorted. Check if target lies inside the sorted half to discard the other half.',
        pseudocode: 'if nums[l] <= nums[mid]:\n  if nums[l] <= target < nums[mid]: r = mid - 1\n  else: l = mid + 1\nelse:\n  if nums[mid] < target <= nums[r]: l = mid + 1\n  else: r = mid - 1'
      },
      {
        id: 'dsa-11',
        title: 'Koko Eating Bananas / Allocate Minimum Pages',
        difficulty: 'Medium',
        pattern: 'Binary Search on Answer',
        companies: ['Google', 'Amazon', 'Infosys SP'],
        complexity: 'Time: O(N log M) • Space: O(1)',
        intuition: 'Answer space [low..high] is monotonic: if speed/capacity k works, any larger k also works. Binary search for the smallest valid k.',
        pseudocode: 'while lo < hi:\n  mid = (lo + hi) // 2\n  if canFinish(mid): hi = mid\n  else: lo = mid + 1'
      },
      {
        id: 'dsa-12',
        title: 'Median of Two Sorted Arrays',
        difficulty: 'Hard',
        pattern: 'Partition Binary Search',
        companies: ['Google', 'Amazon', 'Goldman Sachs'],
        complexity: 'Time: O(log min(M, N)) • Space: O(1)',
        intuition: 'Binary search the partition cut i on the smaller array such that left half has (M+N+1)//2 elements and maxLeft <= minRight.',
        pseudocode: 'Binary search i in [0..m], set j = half - i.\nCheck A[i-1] <= B[j] and B[j-1] <= A[i].'
      }
    ]
  },
  {
    id: 'linked-list',
    title: 'Linked Lists',
    description: 'In-place pointer reversal, fast/slow cycle detection, and LRU Cache.',
    problems: [
      {
        id: 'dsa-13',
        title: 'Reverse Linked List',
        difficulty: 'Easy',
        pattern: '3-Pointer Iterative',
        companies: ['TCS', 'Accenture', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'Save next node, point curr.next to prev, advance prev = curr and curr = nxt.',
        pseudocode: 'prev = None; curr = head\nwhile curr:\n  nxt = curr.next; curr.next = prev; prev = curr; curr = nxt'
      },
      {
        id: 'dsa-14',
        title: 'Linked List Cycle II (Find Cycle Start)',
        difficulty: 'Medium',
        pattern: 'Floyd’s Tortoise & Hare',
        companies: ['Amazon', 'Microsoft', 'Flipkart'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'Detect meeting point with slow/fast pointers. Reset slow to head and advance both by 1 step; they meet at cycle entry.',
        pseudocode: 'After slow == fast: p1 = head, p2 = slow\nwhile p1 != p2: p1 = p1.next; p2 = p2.next'
      },
      {
        id: 'dsa-15',
        title: 'LRU Cache',
        difficulty: 'Medium',
        pattern: 'HashMap + Doubly Linked List',
        companies: ['Amazon', 'Atlassian', 'Flipkart', 'Google'],
        complexity: 'Time: O(1) get/put • Space: O(Capacity)',
        intuition: 'HashMap gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and tail eviction.',
        pseudocode: 'get(k): lookup node, unlink & insert after head.\nput(k, v): update/insert at head; if size > cap, remove tail.prev.'
      },
      {
        id: 'dsa-16',
        title: 'Reverse Nodes in k-Group',
        difficulty: 'Hard',
        pattern: 'Segmented Pointer Reversal',
        companies: ['Microsoft', 'Amazon'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'Verify k nodes remain ahead; reverse exactly k links and reconnect groupPrev to the new group head.',
        pseudocode: 'Find kth node from groupPrev; reverse [groupStart..kth]; update groupPrev.'
      }
    ]
  },
  {
    id: 'stacks-queues',
    title: 'Stacks, Queues & Monotonic Stack',
    description: 'Parentheses matching, next greater elements, histogram areas, and sliding window max.',
    problems: [
      {
        id: 'dsa-17',
        title: 'Valid Parentheses',
        difficulty: 'Easy',
        pattern: 'Stack Matching',
        companies: ['TCS', 'Accenture', 'Amazon'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'Push opening brackets; on closing bracket, verify stack is non-empty and top matches its pair.',
        pseudocode: 'for ch in s:\n  if ch in open: stack.append(ch)\n  elif not stack or stack.pop() != match[ch]: return False'
      },
      {
        id: 'dsa-18',
        title: 'Next Greater Element / Daily Temperatures',
        difficulty: 'Medium',
        pattern: 'Monotonic Decreasing Stack',
        companies: ['Amazon', 'Flipkart', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'Keep indices in decreasing order on the stack. Whenever current element > stack.top(), pop and record distance/value.',
        pseudocode: 'for i, val in enumerate(arr):\n  while stack and arr[stack[-1]] < val:\n    idx = stack.pop(); res[idx] = val\n  stack.append(i)'
      },
      {
        id: 'dsa-19',
        title: 'Largest Rectangle in Histogram',
        difficulty: 'Hard',
        pattern: 'Monotonic Increasing Stack',
        companies: ['Google', 'Amazon', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'For each bar, find nearest smaller bar on left and right in one pass using an increasing stack (append sentinel 0 at end).',
        pseudocode: 'for i in 0..n (with h[n]=0):\n  while stack and h[stack[-1]] > h[i]:\n    height = h[stack.pop()]\n    width = i if not stack else i - stack[-1] - 1'
      },
      {
        id: 'dsa-20',
        title: 'Sliding Window Maximum',
        difficulty: 'Hard',
        pattern: 'Monotonic Deque',
        companies: ['Google', 'Amazon', 'Atlassian'],
        complexity: 'Time: O(N) • Space: O(K)',
        intuition: 'Maintain deque of indices with decreasing values. Pop front if out of window (<= i - k); pop back while smaller than nums[i].',
        pseudocode: 'if dq[0] <= i - k: dq.popleft()\nwhile dq and nums[dq[-1]] <= nums[i]: dq.pop()\ndq.append(i)'
      }
    ]
  },
  {
    id: 'trees-bst',
    title: 'Binary Trees & BST',
    description: 'DFS/BFS traversals, LCA, views, diameter, and BST validation.',
    problems: [
      {
        id: 'dsa-21',
        title: 'Binary Tree Level Order Traversal',
        difficulty: 'Medium',
        pattern: 'Queue BFS',
        companies: ['Amazon', 'Microsoft', 'TCS'],
        complexity: 'Time: O(N) • Space: O(N)',
        intuition: 'Snapshot queue size at the start of each iteration to group nodes level by level.',
        pseudocode: 'while q:\n  sz = len(q); level = []\n  for _ in range(sz): pop node, push children'
      },
      {
        id: 'dsa-22',
        title: 'Diameter of Binary Tree',
        difficulty: 'Easy',
        pattern: 'Bottom-up Height DFS',
        companies: ['Amazon', 'Google', 'Flipkart'],
        complexity: 'Time: O(N) • Space: O(H)',
        intuition: 'At each node, longest path passing through it is leftHeight + rightHeight. Update global max while returning 1 + max(lh, rh).',
        pseudocode: 'def dfs(node):\n  if not node: return 0\n  l, r = dfs(node.left), dfs(node.right)\n  ans = max(ans, l + r)\n  return 1 + max(l, r)'
      },
      {
        id: 'dsa-23',
        title: 'Lowest Common Ancestor (LCA) of Binary Tree',
        difficulty: 'Medium',
        pattern: 'Postorder Recursion',
        companies: ['Amazon', 'Microsoft', 'Google'],
        complexity: 'Time: O(N) • Space: O(H)',
        intuition: 'If root is null, p, or q return root. Recurse left and right: if both non-null, root is LCA; else return whichever is non-null.',
        pseudocode: 'if not root or root == p or root == q: return root\nl, r = lca(root.left), lca(root.right)\nreturn root if (l and r) else (l or r)'
      },
      {
        id: 'dsa-24',
        title: 'Validate Binary Search Tree',
        difficulty: 'Medium',
        pattern: 'Range Bounds DFS',
        companies: ['Amazon', 'Goldman Sachs', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(H)',
        intuition: 'Checking only immediate children fails! Pass valid open interval (minVal, maxVal) down to every subtree.',
        pseudocode: 'def valid(node, lo, hi):\n  if not node: return True\n  return lo < node.val < hi and valid(node.left, lo, node.val) and valid(node.right, node.val, hi)'
      },
      {
        id: 'dsa-25',
        title: 'Binary Tree Maximum Path Sum',
        difficulty: 'Hard',
        pattern: 'Kadane on Trees',
        companies: ['Google', 'Amazon', 'Flipkart'],
        complexity: 'Time: O(N) • Space: O(H)',
        intuition: 'Clamp negative subtree contributions to 0 (`max(0, dfs(child))`). Update global max with `node.val + leftGain + rightGain`.',
        pseudocode: 'l = max(0, dfs(node.left)); r = max(0, dfs(node.right))\nans = max(ans, node.val + l + r)\nreturn node.val + max(l, r)'
      }
    ]
  },
  {
    id: 'heaps-tries',
    title: 'Heaps, Priority Queues & Tries',
    description: 'Top-K streaming queries, median maintenance, and prefix dictionaries.',
    problems: [
      {
        id: 'dsa-26',
        title: 'Kth Largest Element / Top K Frequent Elements',
        difficulty: 'Medium',
        pattern: 'Min-Heap of Size K / Bucket Sort',
        companies: ['Amazon', 'Atlassian', 'Microsoft'],
        complexity: 'Time: O(N log K) • Space: O(K)',
        intuition: 'Maintain a min-heap of size K; whenever heap exceeds K, pop smallest. Top of heap is Kth largest.',
        pseudocode: 'for x in nums:\n  heappush(pq, x)\n  if len(pq) > k: heappop(pq)'
      },
      {
        id: 'dsa-27',
        title: 'Find Median from Data Stream',
        difficulty: 'Hard',
        pattern: 'Two Heaps (Max + Min)',
        companies: ['Google', 'Amazon', 'Goldman Sachs'],
        complexity: 'Time: O(log N) insert • O(1) median',
        intuition: 'Keep lower half in a Max-Heap and upper half in a Min-Heap, balancing sizes so |len(lo) - len(hi)| <= 1.',
        pseudocode: 'Push to lo (maxHeap), move max of lo to hi (minHeap); if len(hi) > len(lo), rebalance.'
      },
      {
        id: 'dsa-28',
        title: 'Implement Trie (Prefix Tree)',
        difficulty: 'Medium',
        pattern: 'Trie Nodes',
        companies: ['Google', 'Microsoft', 'Flipkart'],
        complexity: 'Time: O(L) per word • Space: O(Total Chars)',
        intuition: 'Each node maps char -> child TrieNode plus an isEnd boolean flag.',
        pseudocode: 'insert/search walk children[ch]; startsWith checks prefix path without requiring isEnd.'
      }
    ]
  },
  {
    id: 'graphs',
    title: 'Graphs (BFS, DFS, Topo, Dijkstra, DSU)',
    description: 'Grid islands, multi-source BFS, cycle detection, shortest paths, and Union-Find.',
    problems: [
      {
        id: 'dsa-29',
        title: 'Number of Islands',
        difficulty: 'Medium',
        pattern: 'Grid DFS / BFS',
        companies: ['Amazon', 'Microsoft', 'Google', 'Infosys'],
        complexity: 'Time: O(R · C) • Space: O(R · C)',
        intuition: 'Iterate over cells; when landing on "1", increment island count and flood-fill all connected "1"s to "0".',
        pseudocode: 'for r, c: if grid[r][c] == "1": ans += 1; dfs(r, c)'
      },
      {
        id: 'dsa-30',
        title: 'Rotting Oranges',
        difficulty: 'Medium',
        pattern: 'Multi-Source BFS',
        companies: ['Amazon', 'Flipkart', 'Atlassian'],
        complexity: 'Time: O(R · C) • Space: O(R · C)',
        intuition: 'Push ALL initially rotten oranges into the queue at t=0. Run level-order BFS counting fresh oranges converted.',
        pseudocode: 'Seed queue with all 2s, count fresh 1s; BFS minute-by-minute until queue empty or fresh == 0.'
      },
      {
        id: 'dsa-31',
        title: 'Course Schedule I & II',
        difficulty: 'Medium',
        pattern: 'Kahn’s Topological Sort',
        companies: ['Amazon', 'Google', 'Microsoft'],
        complexity: 'Time: O(V + E) • Space: O(V + E)',
        intuition: 'Build directed graph prereq -> course and compute indegrees. Process indegree-0 nodes via queue; valid if all V nodes visited.',
        pseudocode: 'q = [u for u in V if indeg[u]==0]; while q: pop u, relax neighbors.'
      },
      {
        id: 'dsa-32',
        title: 'Network Delay Time (Dijkstra)',
        difficulty: 'Medium',
        pattern: 'Dijkstra Min-Heap',
        companies: ['Google', 'Amazon', 'Atlassian'],
        complexity: 'Time: O((V + E) log V) • Space: O(V + E)',
        intuition: 'Run Dijkstra from source k using priority queue (dist, node). Skip stale entries where d > dist[u].',
        pseudocode: 'while pq: d, u = heappop(pq); if d > dist[u]: continue; relax edges (u, v, w).'
      },
      {
        id: 'dsa-33',
        title: 'Number of Connected Components / Redundant Connection',
        difficulty: 'Medium',
        pattern: 'Disjoint Set Union (Union-Find)',
        companies: ['Google', 'Flipkart', 'Infosys SP'],
        complexity: 'Time: O(E · α(N)) • Space: O(N)',
        intuition: 'Use path compression + union by rank. An edge whose endpoints already share the same root forms a cycle.',
        pseudocode: 'def find(x): if p[x] != x: p[x] = find(p[x]); return p[x]'
      }
    ]
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming (1D, 2D, Knapsack, LIS)',
    description: 'State definitions, memoization-to-tabulation conversion, and space optimization.',
    problems: [
      {
        id: 'dsa-34',
        title: 'Climbing Stairs / House Robber',
        difficulty: 'Easy',
        pattern: '1D Linear DP',
        companies: ['TCS', 'Amazon', 'Microsoft'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'House Robber transition: dp[i] = max(dp[i-1], nums[i] + dp[i-2]). Track only prev2 and prev1.',
        pseudocode: 'prev2 = prev1 = 0\nfor x in nums: prev2, prev1 = prev1, max(prev1, prev2 + x)'
      },
      {
        id: 'dsa-35',
        title: 'Coin Change (Minimum Coins)',
        difficulty: 'Medium',
        pattern: 'Unbounded Knapsack DP',
        companies: ['Amazon', 'Goldman Sachs', 'Flipkart'],
        complexity: 'Time: O(N · Amount) • Space: O(Amount)',
        intuition: 'dp[a] = min coins for amount a. Initialize dp[0] = 0, others = INF. For each coin, update dp[a] = min(dp[a], 1 + dp[a - coin]).',
        pseudocode: 'for a in 1..amount:\n  for c in coins: if a >= c: dp[a] = min(dp[a], 1 + dp[a - c])'
      },
      {
        id: 'dsa-36',
        title: 'Longest Increasing Subsequence (LIS)',
        difficulty: 'Medium',
        pattern: 'Patience Sorting / Binary Search',
        companies: ['Google', 'Infosys SP', 'Microsoft'],
        complexity: 'Time: O(N log N) • Space: O(N)',
        intuition: 'Maintain tails array where tails[k] is smallest ending value of an increasing subsequence of length k+1; binary search replacement index.',
        pseudocode: 'for x in nums: idx = lower_bound(tails, x); replace or append'
      },
      {
        id: 'dsa-37',
        title: 'Longest Common Subsequence (LCS)',
        difficulty: 'Medium',
        pattern: '2D String DP',
        companies: ['Amazon', 'Google', 'TCS Prime'],
        complexity: 'Time: O(M · N) • Space: O(N)',
        intuition: 'If s1[i-1] == s2[j-1], 1 + dp[i-1][j-1]; else max(dp[i-1][j], dp[i][j-1]).',
        pseudocode: 'Match -> diagonal + 1; Mismatch -> max(up, left).'
      },
      {
        id: 'dsa-38',
        title: 'Edit Distance (Levenshtein)',
        difficulty: 'Hard',
        pattern: '2D String DP',
        companies: ['Google', 'Amazon', 'Microsoft'],
        complexity: 'Time: O(M · N) • Space: O(N)',
        intuition: 'Insert, Delete, or Replace corresponds to min(dp[i][j-1], dp[i-1][j], dp[i-1][j-1]) + 1.',
        pseudocode: 'if w1[i-1] == w2[j-1]: dp[i][j] = dp[i-1][j-1] else 1 + min(insert, delete, replace)'
      }
    ]
  },
  {
    id: 'greedy-backtracking',
    title: 'Greedy & Backtracking',
    description: 'Decision trees, constraint pruning, subsets/permutations, and greedy scheduling.',
    problems: [
      {
        id: 'dsa-39',
        title: 'Subsets & Combination Sum',
        difficulty: 'Medium',
        pattern: 'Include / Exclude Backtracking',
        companies: ['Amazon', 'Microsoft', 'TCS'],
        complexity: 'Time: O(2^N) • Space: O(N)',
        intuition: 'At index i, explore choices from start..n-1, push element, recurse, and pop to backtrack cleanly.',
        pseudocode: 'def bt(idx, path, rem):\n  if rem == 0: res.append(path[:]); return\n  for i in idx..n-1: path.append(a[i]); bt(i, path, rem-a[i]); path.pop()'
      },
      {
        id: 'dsa-40',
        title: 'N-Queens',
        difficulty: 'Hard',
        pattern: 'Backtracking with Diagonal Sets',
        companies: ['Google', 'Amazon', 'Flipkart'],
        complexity: 'Time: O(N!) • Space: O(N)',
        intuition: 'Place 1 queen per row; track used cols, (r - c) main diagonals, and (r + c) anti-diagonals in O(1) hash sets.',
        pseudocode: 'Check c not in cols, (r-c) not in diag1, (r+c) not in diag2.'
      },
      {
        id: 'dsa-41',
        title: 'Jump Game I & II',
        difficulty: 'Medium',
        pattern: 'Greedy Farthest Reach',
        companies: ['Amazon', 'Flipkart', 'Infosys'],
        complexity: 'Time: O(N) • Space: O(1)',
        intuition: 'For Jump Game II, treat each jump as a BFS level [l..curEnd]. Track farthest reach; when i hits curEnd, increment jumps and set curEnd = farthest.',
        pseudocode: 'for i in 0..n-2:\n  farthest = max(farthest, i + nums[i])\n  if i == curEnd: jumps += 1; curEnd = farthest'
      }
    ]
  }
];
