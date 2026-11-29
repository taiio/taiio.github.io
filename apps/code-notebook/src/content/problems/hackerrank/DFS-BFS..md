---
title: Template to resolve on problem
number: 217
source: Hackerrank
category: DFS, BFS, Linkedin List, BST
difficulty: Easy
tags: DFS, BFS, Linkedin List, BST 
url: 
---

## Solution: DFS - BFS.
- time: O(n)
- space: O(n)


```typescript

/* ============================================================
   DFS / BFS DSA TEMPLATE - TYPESCRIPT
   Includes:
   - Binary Search Tree (BST)
   - Graph (Adjacency List)
   - DFS / BFS
   - Shortest Path
   - Connected Components
   - Cycle Detection
   - Grid / Matrix DFS & BFS
   - Multi-source BFS
   ============================================================ */


/* ============================================================
   1. BINARY SEARCH TREE (BST)
   ============================================================ */

class TreeNode<T> {
  val: T;
  left: TreeNode<T> | null = null;
  right: TreeNode<T> | null = null;

  constructor(val: T) {
    this.val = val;
  }
}

class BST<T> {
  root: TreeNode<T> | null = null;

  // ------------------------------------------------------------
  // Insert
  // ------------------------------------------------------------

  insert(val: T): void {
    const newNode = new TreeNode(val);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let cur = this.root;

    while (true) {
      if (val < cur.val) {
        if (!cur.left) {
          cur.left = newNode;
          return;
        }

        cur = cur.left;
      } else {
        if (!cur.right) {
          cur.right = newNode;
          return;
        }

        cur = cur.right;
      }
    }
  }

  // ------------------------------------------------------------
  // Search
  // ------------------------------------------------------------

  search(val: T): TreeNode<T> | null {
    let cur = this.root;

    while (cur) {
      if (val === cur.val) return cur;

      if (val < cur.val) {
        cur = cur.left;
      } else {
        cur = cur.right;
      }
    }

    return null;
  }

  // ------------------------------------------------------------
  // DFS - Recursive
  // ------------------------------------------------------------

  // Preorder: Node -> Left -> Right
  dfsPreorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    res.push(node.val);

    this.dfsPreorder(node.left, res);
    this.dfsPreorder(node.right, res);

    return res;
  }

  // Inorder: Left -> Node -> Right
  //
  // IMPORTANT:
  // In a BST, inorder traversal produces sorted values.
  dfsInorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    this.dfsInorder(node.left, res);
    res.push(node.val);
    this.dfsInorder(node.right, res);

    return res;
  }

  // Postorder: Left -> Right -> Node
  dfsPostorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    this.dfsPostorder(node.left, res);
    this.dfsPostorder(node.right, res);
    res.push(node.val);

    return res;
  }

  // ------------------------------------------------------------
  // DFS - Iterative
  // ------------------------------------------------------------

  // Iterative preorder traversal
  dfsIterative(): T[] {
    const res: T[] = [];

    if (!this.root) return res;

    const stack: TreeNode<T>[] = [this.root];

    while (stack.length > 0) {
      const node = stack.pop()!;

      res.push(node.val);

      // Push right first so left is processed first.
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS - Level Order
  // ------------------------------------------------------------

  bfs(): T[][] {
    const res: T[][] = [];

    if (!this.root) return res;

    const queue: TreeNode<T>[] = [this.root];

    while (queue.length > 0) {
      const levelSize = queue.length;
      const level: T[] = [];

      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift()!;

        level.push(node.val);

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }

      res.push(level);
    }

    return res;
  }

  // ------------------------------------------------------------
  // Find Minimum
  // ------------------------------------------------------------

  findMin(node: TreeNode<T> | null = this.root): T | null {
    if (!node) return null;

    let cur = node;

    while (cur.left) {
      cur = cur.left;
    }

    return cur.val;
  }

  // ------------------------------------------------------------
  // Find Maximum
  // ------------------------------------------------------------

  findMax(node: TreeNode<T> | null = this.root): T | null {
    if (!node) return null;

    let cur = node;

    while (cur.right) {
      cur = cur.right;
    }

    return cur.val;
  }

  // ------------------------------------------------------------
  // Tree Height
  // ------------------------------------------------------------

  height(node: TreeNode<T> | null = this.root): number {
    if (!node) return 0;

    return 1 + Math.max(
      this.height(node.left),
      this.height(node.right)
    );
  }

  // ------------------------------------------------------------
  // Count Nodes
  // ------------------------------------------------------------

  countNodes(node: TreeNode<T> | null = this.root): number {
    if (!node) return 0;

    return (
      1 +
      this.countNodes(node.left) +
      this.countNodes(node.right)
    );
  }

  // ------------------------------------------------------------
  // Check if Tree Contains a Value
  // ------------------------------------------------------------

  contains(val: T): boolean {
    return this.search(val) !== null;
  }
}


/* ============================================================
   2. GRAPH - ADJACENCY LIST
   ============================================================ */

class Graph<T> {
  private adjList: Map<T, T[]> = new Map();
  private directed: boolean;

  constructor(directed: boolean = false) {
    this.directed = directed;
  }

  // ------------------------------------------------------------
  // Add Vertex
  // ------------------------------------------------------------

  addVertex(v: T): void {
    if (!this.adjList.has(v)) {
      this.adjList.set(v, []);
    }
  }

  // ------------------------------------------------------------
  // Add Edge
  // ------------------------------------------------------------

  addEdge(u: T, v: T): void {
    this.addVertex(u);
    this.addVertex(v);

    this.adjList.get(u)!.push(v);

    if (!this.directed) {
      this.adjList.get(v)!.push(u);
    }
  }

  // ------------------------------------------------------------
  // Get Neighbors
  // ------------------------------------------------------------

  getNeighbors(v: T): T[] {
    return this.adjList.get(v) ?? [];
  }

  // ------------------------------------------------------------
  // Get All Vertices
  // ------------------------------------------------------------

  getVertices(): T[] {
    return [...this.adjList.keys()];
  }

  // ------------------------------------------------------------
  // DFS - Recursive
  // ------------------------------------------------------------

  dfsRecursive(
    start: T,
    visited: Set<T> = new Set(),
    res: T[] = []
  ): T[] {
    if (visited.has(start)) return res;

    visited.add(start);
    res.push(start);

    for (const neighbor of this.getNeighbors(start)) {
      this.dfsRecursive(neighbor, visited, res);
    }

    return res;
  }

  // ------------------------------------------------------------
  // DFS - Iterative
  // ------------------------------------------------------------

  dfsIterative(start: T): T[] {
    const visited = new Set<T>();
    const stack: T[] = [start];
    const res: T[] = [];

    while (stack.length > 0) {
      const node = stack.pop()!;

      if (visited.has(node)) continue;

      visited.add(node);
      res.push(node);

      const neighbors = this.getNeighbors(node);

      // Reverse so traversal follows insertion order.
      for (let i = neighbors.length - 1; i >= 0; i--) {
        if (!visited.has(neighbors[i])) {
          stack.push(neighbors[i]);
        }
      }
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS
  // ------------------------------------------------------------

  bfs(start: T): T[] {
    const visited = new Set<T>([start]);
    const queue: T[] = [start];
    const res: T[] = [];

    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];

      res.push(node);

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS - Shortest Path in Unweighted Graph
  // ------------------------------------------------------------

  bfsShortestPath(start: T, end: T): T[] | null {
    const visited = new Set<T>([start]);

    const queue: T[] = [start];

    const parent = new Map<T, T | null>();
    parent.set(start, null);

    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];

      if (node === end) {
        const path: T[] = [];

        let cur: T | null = end;

        while (cur !== null) {
          path.push(cur);
          cur = parent.get(cur)!;
        }

        path.reverse();

        return path;
      }

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          parent.set(neighbor, node);
          queue.push(neighbor);
        }
      }
    }

    return null;
  }

  // ------------------------------------------------------------
  // BFS - Shortest Distance
  // ------------------------------------------------------------

  bfsShortestDistance(start: T, end: T): number {
    const visited = new Set<T>([start]);

    const queue: Array<[T, number]> = [[start, 0]];

    let head = 0;

    while (head < queue.length) {
      const [node, distance] = queue[head++];

      if (node === end) {
        return distance;
      }

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([neighbor, distance + 1]);
        }
      }
    }

    return -1;
  }

  // ------------------------------------------------------------
  // Count Connected Components
  // ------------------------------------------------------------

  countComponents(): number {
    const visited = new Set<T>();
    let count = 0;

    for (const vertex of this.getVertices()) {
      if (visited.has(vertex)) continue;

      count++;

      const stack: T[] = [vertex];

      while (stack.length > 0) {
        const node = stack.pop()!;

        if (visited.has(node)) continue;

        visited.add(node);

        for (const neighbor of this.getNeighbors(node)) {
          if (!visited.has(neighbor)) {
            stack.push(neighbor);
          }
        }
      }
    }

    return count;
  }

  // ------------------------------------------------------------
  // Detect Cycle - Undirected Graph
  // ------------------------------------------------------------

  hasCycleUndirected(): boolean {
    const visited = new Set<T>();

    for (const start of this.getVertices()) {
      if (visited.has(start)) continue;

      const stack: Array<[T, T | null]> = [
        [start, null]
      ];

      while (stack.length > 0) {
        const [node, parent] = stack.pop()!;

        if (visited.has(node)) {
          return true;
        }

        visited.add(node);

        for (const neighbor of this.getNeighbors(node)) {
          if (neighbor !== parent) {
            stack.push([neighbor, node]);
          }
        }
      }
    }

    return false;
  }
}


/* ============================================================
   3. GRID / MATRIX DFS
   ============================================================ */

// Common 4-direction movement:
//
//        UP
//         |
// LEFT -- (r,c) -- RIGHT
//         |
//       DOWN

const dirs = [
  [0, 1],   // right
  [0, -1],  // left
  [1, 0],   // down
  [-1, 0]   // up
];


// ------------------------------------------------------------
// Grid DFS
// ------------------------------------------------------------

function dfsGrid(
  grid: number[][],
  startRow: number,
  startCol: number
): void {
  const rows = grid.length;
  const cols = grid[0].length;

  const visited = new Set<string>();

  function dfs(r: number, c: number): void {
    // Boundary check
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols
    ) {
      return;
    }

    const key = `${r},${c}`;

    // Already visited
    if (visited.has(key)) return;

    // Example condition:
    // Only visit cells containing 1.
    if (grid[r][c] !== 1) return;

    visited.add(key);

    for (const [dr, dc] of dirs) {
      dfs(r + dr, c + dc);
    }
  }

  dfs(startRow, startCol);
}


/* ============================================================
   4. NUMBER OF ISLANDS
   ============================================================ */

function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;

  let count = 0;

  function dfs(r: number, c: number): void {
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols ||
      grid[r][c] !== "1"
    ) {
      return;
    }

    // Mark visited by changing "1" -> "0"
    grid[r][c] = "0";

    for (const [dr, dc] of dirs) {
      dfs(r + dr, c + dc);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}


/* ============================================================
   5. GRID BFS - SHORTEST PATH
   ============================================================ */

function shortestPathGrid(
  grid: number[][],
  start: [number, number],
  end: [number, number]
): number {
  const rows = grid.length;
  const cols = grid[0].length;

  const [sr, sc] = start;
  const [er, ec] = end;

  if (grid[sr][sc] === 0 || grid[er][ec] === 0) {
    return -1;
  }

  const queue: Array<[number, number, number]> = [
    [sr, sc, 0]
  ];

  const visited = new Set<string>();
  visited.add(`${sr},${sc}`);

  let head = 0;

  while (head < queue.length) {
    const [r, c, distance] = queue[head++];

    if (r === er && c === ec) {
      return distance;
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= rows ||
        nc < 0 ||
        nc >= cols
      ) {
        continue;
      }

      if (grid[nr][nc] === 0) continue;

      const key = `${nr},${nc}`;

      if (visited.has(key)) continue;

      visited.add(key);

      queue.push([
        nr,
        nc,
        distance + 1
      ]);
    }
  }

  return -1;
}


/* ============================================================
   6. MULTI-SOURCE BFS
   ============================================================ */

// Useful for problems like:
//
// - Rotting Oranges
// - Walls and Gates
// - Distance from nearest 0
// - Infection / spreading problems
// - Fire spreading
// - Multiple starting points

function multiSourceBFS(
  grid: number[][]
): number[][] {
  const rows = grid.length;
  const cols = grid[0].length;

  const distance = Array.from(
    { length: rows },
    () => Array(cols).fill(-1)
  );

  const queue: Array<[number, number]> = [];

  // Add ALL starting points first.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) {
        distance[r][c] = 0;
        queue.push([r, c]);
      }
    }
  }

  let head = 0;

  while (head < queue.length) {
    const [r, c] = queue[head++];

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= rows ||
        nc < 0 ||
        nc >= cols
      ) {
        continue;
      }

      if (distance[nr][nc] !== -1) continue;

      distance[nr][nc] = distance[r][c] + 1;

      queue.push([nr, nc]);
    }
  }

  return distance;
}


/* ============================================================
   7. TOPOLOGICAL SORT - DIRECTED GRAPH
   ============================================================ */

// Kahn's Algorithm
//
// Useful for:
// - Course Schedule
// - Dependency problems
// - Build systems
// - Task scheduling

function topologicalSort(
  numNodes: number,
  edges: Array<[number, number]>
): number[] {
  const graph: number[][] = Array.from(
    { length: numNodes },
    () => []
  );

  const indegree = new Array(numNodes).fill(0);

  for (const [u, v] of edges) {
    graph[u].push(v);
    indegree[v]++;
  }

  const queue: number[] = [];

  for (let i = 0; i < numNodes; i++) {
    if (indegree[i] === 0) {
      queue.push(i);
    }
  }

  const result: number[] = [];

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of graph[node]) {
      indegree[neighbor]--;

      if (indegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  // If not all nodes were processed,
  // the graph contains a cycle.
  if (result.length !== numNodes) {
    return [];
  }

  return result;
}


/* ============================================================
   8. BFS TREE / LEVEL ORDER TEMPLATE
   ============================================================ */

function levelOrder<T>(
  root: TreeNode<T> | null
): T[][] {
  if (!root) return [];

  const result: T[][] = [];
  const queue: TreeNode<T>[] = [root];

  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    const level: T[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];

      level.push(node.val);

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }

    result.push(level);
  }

  return result;
}


/* ============================================================
   9. TREE DFS - COMMON PATTERN
   ============================================================ */

// Example:
// Find maximum value in a binary tree.

function maxTreeValue(
  root: TreeNode<number> | null
): number {
  if (!root) return -Infinity;

  const leftMax = maxTreeValue(root.left);
  const rightMax = maxTreeValue(root.right);

  return Math.max(
    root.val,
    leftMax,
    rightMax
  );
}


/* ============================================================
   10. TREE DFS - PATH SUM
   ============================================================ */

function hasPathSum(
  root: TreeNode<number> | null,
  targetSum: number
): boolean {
  if (!root) return false;

  // Leaf node
  if (!root.left && !root.right) {
    return root.val === targetSum;
  }

  const remaining = targetSum - root.val;

  return (
    hasPathSum(root.left, remaining) ||
    hasPathSum(root.right, remaining)
  );
}


/* ============================================================
   11. GENERIC DFS TEMPLATE
   ============================================================ */

function dfsTemplate<T>(
  start: T,
  getNeighbors: (node: T) => T[]
): T[] {
  const visited = new Set<T>();
  const result: T[] = [];

  function dfs(node: T): void {
    if (visited.has(node)) return;

    visited.add(node);
    result.push(node);

    for (const neighbor of getNeighbors(node)) {
      dfs(neighbor);
    }
  }

  dfs(start);

  return result;
}


/* ============================================================
   12. GENERIC BFS TEMPLATE
   ============================================================ */

function bfsTemplate<T>(
  start: T,
  getNeighbors: (node: T) => T[]
): T[] {
  const visited = new Set<T>([start]);
  const queue: T[] = [start];
  const result: T[] = [];

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of getNeighbors(node)) {
      if (visited.has(neighbor)) continue;

      visited.add(neighbor);
      queue.push(neighbor);
    }
  }

  return result;
}


/* ============================================================
   13. EXAMPLE USAGE
   ============================================================ */

// ------------------------------------------------------------
// BST
// ------------------------------------------------------------

const bst = new BST<number>();

[5, 3, 8, 1, 4, 7, 9].forEach(n => {
  bst.insert(n);
});

console.log(
  "Preorder:",
  bst.dfsPreorder()
);

console.log(
  "Inorder:",
  bst.dfsInorder()
);

console.log(
  "Postorder:",
  bst.dfsPostorder()
);

console.log(
  "DFS iterative:",
  bst.dfsIterative()
);

console.log(
  "BFS:",
  bst.bfs()
);

console.log(
  "Search 7:",
  bst.contains(7)
);

console.log(
  "Min:",
  bst.findMin()
);

console.log(
  "Max:",
  bst.findMax()
);

console.log(
  "Height:",
  bst.height()
);


// ------------------------------------------------------------
// Graph
// ------------------------------------------------------------

const graph = new Graph<string>(false);

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");
graph.addEdge("D", "E");

console.log(
  "DFS recursive:",
  graph.dfsRecursive("A")
);

console.log(
  "DFS iterative:",
  graph.dfsIterative("A")
);

console.log(
  "BFS:",
  graph.bfs("A")
);

console.log(
  "Shortest path A -> E:",
  graph.bfsShortestPath("A", "E")
);

console.log(
  "Shortest distance A -> E:",
  graph.bfsShortestDistance("A", "E")
);


/* ============================================================
   14. QUICK DSA NOTES
   ============================================================

   DFS
   ---
   Use DFS when you need to:

   - Explore an entire branch
   - Search for a path
   - Backtracking
   - Count connected components
   - Detect cycles
   - Explore trees
   - Solve recursive problems


   BFS
   ---
   Use BFS when you need to:

   - Find shortest path in an unweighted graph
   - Traverse level by level
   - Solve tree level-order problems
   - Simulate spreading / infection
   - Multi-source BFS
   - Find minimum number of steps


   GRAPH
   -----

   Adjacency List:

       A -> [B, C]
       B -> [A, D]
       C -> [A, D]
       D -> [B, C, E]
       E -> [D]


   DFS:

       stack / recursion
       visited Set


   BFS:

       queue
       visited Set


   GRID
   ----

   Common directions:

       const dirs = [
         [0, 1],    // right
         [0, -1],   // left
         [1, 0],    // down
         [-1, 0]    // up
       ];


   8-DIRECTION GRID
   ----------------

   const dirs8 = [
     [-1, -1], [-1, 0], [-1, 1],
     [ 0, -1],          [ 0, 1],
     [ 1, -1], [ 1, 0], [ 1, 1]
   ];


   IMPORTANT:
   ----------

   For BFS in TypeScript, avoid repeated queue.shift()
   for large inputs because shift() is O(n).

   Prefer:

       let head = 0;

       while (head < queue.length) {
         const node = queue[head++];
       }


   COMPLEXITY
   ----------

   DFS:
       Time  = O(V + E)
       Space = O(V)

   BFS:
       Time  = O(V + E)
       Space = O(V)

   Grid DFS/BFS:
       Time  = O(rows * cols)
       Space = O(rows * cols)


   BST:
       Average search/insert = O(log n)
       Worst-case            = O(n)

   ============================================================ */
```


## Solution: DP - Dynamic Programing.
- time: O(n)
- space: O(n)



```typescript

/* ============================================================
   DYNAMIC PROGRAMMING — SENIOR DSA INTERVIEW PLAYBOOK
   TypeScript

   Goal:
   - Recognize DP
   - Derive the state
   - Derive the transition
   - Implement Top-Down
   - Implement Bottom-Up
   - Optimize Space
   - Explain trade-offs in an interview
   ============================================================ */


/* ============================================================
   0. UNIVERSAL DP THINKING PROCESS
   ============================================================

   When you see a problem, ask:

   1. Can I define the problem using a smaller subproblem?
   2. Are the same subproblems repeated?
   3. What is my STATE?
   4. What is my TRANSITION?
   5. What are my BASE CASES?
   6. What is the ORDER of computation?
   7. Can I reduce SPACE?

   General form:

       dp[state] = best / number of ways / possible(state)

   Interview explanation:

       State:
       Transition:
       Base case:
       Iteration order:
       Time:
       Space:
       Space optimization:
*/


/* ============================================================
   1. FIBONACCI / LINEAR DP
   ============================================================

   Problem:
   Given n, return the nth Fibonacci number.

   Example:
   F(5) = 5

   Recurrence:

       F(n) = F(n - 1) + F(n - 2)
*/


// ------------------------------------------------------------
// Way 1: Brute Force Recursion
// ------------------------------------------------------------

function fibBruteForce(n: number): number {
    if (n <= 1) {
        return n;
    }

    return fibBruteForce(n - 1) + fibBruteForce(n - 2);
}

/*
Time:  O(2^n)
Space: O(n) recursion stack

Problem:
The same subproblems are calculated repeatedly.
*/


// ------------------------------------------------------------
// Way 2: Top-Down DP / Memoization
// ------------------------------------------------------------

function fibMemo(n: number): number {
    const memo = new Map<number, number>();

    function dfs(n: number): number {
        if (n <= 1) {
            return n;
        }

        if (memo.has(n)) {
            return memo.get(n)!;
        }

        const result = dfs(n - 1) + dfs(n - 2);

        memo.set(n, result);

        return result;
    }

    return dfs(n);
}

/*
Time:  O(n)
Space: O(n)

Pattern:

    function dfs(state) {
        if (base case) return ...

        if (memo.has(state)) {
            return memo.get(state)!
        }

        const result = ...

        memo.set(state, result)

        return result
    }
*/


// ------------------------------------------------------------
// Way 3: Bottom-Up DP
// ------------------------------------------------------------

function fibBottomUp(n: number): number {
    if (n <= 1) {
        return n;
    }

    const dp = new Array<number>(n + 1);

    dp[0] = 0;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}

/*
Time:  O(n)
Space: O(n)
*/


// ------------------------------------------------------------
// Way 4: Space Optimized
// ------------------------------------------------------------

function fibOptimized(n: number): number {
    if (n <= 1) {
        return n;
    }

    let prev2 = 0;
    let prev1 = 1;

    for (let i = 2; i <= n; i++) {
        const current = prev1 + prev2;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

/*
Time:  O(n)
Space: O(1)

Senior interview point:

    We only need dp[i - 1] and dp[i - 2].

    Therefore the entire DP array is unnecessary.
*/


/* ============================================================
   2. CLIMBING STAIRS
   ============================================================

   Problem:

   You can climb either 1 or 2 steps.

   How many distinct ways can you reach step n?

   State:

       dp[i] = number of ways to reach i

   Transition:

       dp[i] = dp[i - 1] + dp[i - 2]

   Base:

       dp[0] = 1
       dp[1] = 1
*/


function climbStairs(n: number): number {
    if (n <= 1) {
        return 1;
    }

    let one = 1;
    let two = 1;

    for (let i = 2; i <= n; i++) {
        const current = one + two;

        two = one;
        one = current;
    }

    return one;
}


/* ============================================================
   3. HOUSE ROBBER
   ============================================================

   Problem:

   Cannot rob two adjacent houses.

   Example:

       [2, 7, 9, 3, 1]

   Answer:

       12

   State:

       dp[i] = maximum money using houses [0..i]

   Choice:

       Skip house i
       Take house i

   Transition:

       dp[i] = max(
           dp[i - 1],
           dp[i - 2] + nums[i]
       )
*/


function robMemo(nums: number[]): number {
    const memo = new Map<number, number>();

    function dfs(i: number): number {
        if (i < 0) {
            return 0;
        }

        if (memo.has(i)) {
            return memo.get(i)!;
        }

        const skip = dfs(i - 1);
        const take = dfs(i - 2) + nums[i];

        const result = Math.max(skip, take);

        memo.set(i, result);

        return result;
    }

    return dfs(nums.length - 1);
}


function robBottomUp(nums: number[]): number {
    const n = nums.length;

    if (n === 0) {
        return 0;
    }

    if (n === 1) {
        return nums[0];
    }

    const dp = new Array<number>(n);

    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);

    for (let i = 2; i < n; i++) {
        dp[i] = Math.max(
            dp[i - 1],
            dp[i - 2] + nums[i]
        );
    }

    return dp[n - 1];
}


function robOptimized(nums: number[]): number {
    let prev2 = 0;
    let prev1 = 0;

    for (const money of nums) {
        const current = Math.max(
            prev1,
            prev2 + money
        );

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}


/* ============================================================
   4. 0/1 KNAPSACK
   ============================================================

   Each item can be selected AT MOST ONCE.

   State:

       dp[i][capacity]

   Meaning:

       Maximum value using first i items
       with capacity <= capacity.

   Choice:

       Don't take item i

       Take item i

   Transition:

       dp[i][c] =
           max(
               dp[i - 1][c],
               dp[i - 1][c - weight] + value
           )

   Important:

       0/1 Knapsack
       -> iterate capacity BACKWARD

       Unbounded Knapsack
       -> iterate capacity FORWARD
*/


function knapsack01(
    weights: number[],
    values: number[],
    capacity: number
): number {
    const dp = new Array<number>(capacity + 1).fill(0);

    for (let i = 0; i < weights.length; i++) {
        const weight = weights[i];
        const value = values[i];

        for (let c = capacity; c >= weight; c--) {
            dp[c] = Math.max(
                dp[c],
                dp[c - weight] + value
            );
        }
    }

    return dp[capacity];
}


/* ============================================================
   5. COIN CHANGE
   ============================================================

   Problem:

   coins = [1, 2, 5]
   amount = 11

   Answer:

       3

   because:

       5 + 5 + 1

   State:

       dp[amount]

   Meaning:

       Minimum number of coins required.

   Transition:

       dp[a] = min(
           dp[a],
           dp[a - coin] + 1
       )
*/


function coinChange(
    coins: number[],
    amount: number
): number {
    const INF = amount + 1;

    const dp = new Array<number>(amount + 1)
        .fill(INF);

    dp[0] = 0;

    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (a >= coin) {
                dp[a] = Math.min(
                    dp[a],
                    dp[a - coin] + 1
                );
            }
        }
    }

    return dp[amount] === INF
        ? -1
        : dp[amount];
}


/* ============================================================
   6. COIN CHANGE II
   ============================================================

   Difference:

       Coin Change:
           minimum number of coins

       Coin Change II:
           number of combinations

   Critical detail:

       Loop coins FIRST.

   This avoids counting:

       [1,2]
       [2,1]

   as different combinations.
*/


function coinChangeCombinations(
    coins: number[],
    amount: number
): number {
    const dp = new Array<number>(amount + 1)
        .fill(0);

    dp[0] = 1;

    for (const coin of coins) {
        for (let a = coin; a <= amount; a++) {
            dp[a] += dp[a - coin];
        }
    }

    return dp[amount];
}


/* ============================================================
   7. UNIQUE PATHS / GRID DP
   ============================================================

   Grid:

       Start -> End

   Can move:

       Right
       Down

   State:

       dp[row][col]

   Transition:

       dp[r][c] =
           dp[r - 1][c] +
           dp[r][c - 1]
*/


function uniquePaths(
    rows: number,
    cols: number
): number {
    const dp = new Array<number>(cols).fill(1);

    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
            dp[c] += dp[c - 1];
        }
    }

    return dp[cols - 1];
}


/* ============================================================
   8. LONGEST INCREASING SUBSEQUENCE
   ============================================================

   Basic DP:

       dp[i] =
       length of LIS ending at i

   Transition:

       if nums[j] < nums[i]

           dp[i] = max(
               dp[i],
               dp[j] + 1
           )

   O(n²) solution.

   Senior follow-up:

       Can you do O(n log n)?

   Answer:

       Maintain tails[] and binary search.
*/


function lengthOfLIS(nums: number[]): number {
    const n = nums.length;

    if (n === 0) {
        return 0;
    }

    const dp = new Array<number>(n).fill(1);

    let answer = 1;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(
                    dp[i],
                    dp[j] + 1
                );
            }
        }

        answer = Math.max(answer, dp[i]);
    }

    return answer;
}


/* ============================================================
   9. LIS — O(n log n)
   ============================================================ */

function lengthOfLISOptimized(nums: number[]): number {
    const tails: number[] = [];

    for (const num of nums) {
        let left = 0;
        let right = tails.length;

        while (left < right) {
            const mid = Math.floor(
                (left + right) / 2
            );

            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        tails[left] = num;
    }

    return tails.length;
}


/* ============================================================
   10. LONGEST COMMON SUBSEQUENCE
   ============================================================

   State:

       dp[i][j]

   Meaning:

       LCS of:

           text1[0..i)
           text2[0..j)

   Transition:

       if equal:

           dp[i][j] =
               dp[i - 1][j - 1] + 1

       else:

           max(
               dp[i - 1][j],
               dp[i][j - 1]
           )
*/


function longestCommonSubsequence(
    a: string,
    b: string
): number {
    const dp = Array.from(
        { length: a.length + 1 },
        () => new Array<number>(b.length + 1).fill(0)
    );

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] =
                    dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[a.length][b.length];
}


/* ============================================================
   11. EDIT DISTANCE
   ============================================================

   Operations:

       Insert
       Delete
       Replace

   State:

       dp[i][j]

   Meaning:

       Minimum operations to transform
       first i characters into first j characters.

   If equal:

       dp[i][j] =
           dp[i - 1][j - 1]

   Otherwise:

       1 + min(
           insert,
           delete,
           replace
       )
*/


function editDistance(
    word1: string,
    word2: string
): number {
    const dp = Array.from(
        { length: word1.length + 1 },
        () => new Array<number>(
            word2.length + 1
        ).fill(0)
    );

    for (let i = 0; i <= word1.length; i++) {
        dp[i][0] = i;
    }

    for (let j = 0; j <= word2.length; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i <= word1.length; i++) {
        for (let j = 1; j <= word2.length; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] =
                    dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // delete
                    dp[i][j - 1],     // insert
                    dp[i - 1][j - 1]  // replace
                );
            }
        }
    }

    return dp[word1.length][word2.length];
}


/* ============================================================
   12. PARTITION EQUAL SUBSET SUM
   ============================================================

   Transform:

       total sum must be even.

   Target:

       total / 2

   Now becomes:

       0/1 subset sum.

   State:

       dp[s] = whether sum s is achievable.

   IMPORTANT:

       Iterate backward.

       Why?

       Each number can only be used once.
*/


function canPartition(nums: number[]): boolean {
    const total = nums.reduce(
        (sum, num) => sum + num,
        0
    );

    if (total % 2 !== 0) {
        return false;
    }

    const target = total / 2;

    const dp = new Array<boolean>(
        target + 1
    ).fill(false);

    dp[0] = true;

    for (const num of nums) {
        for (let sum = target; sum >= num; sum--) {
            dp[sum] =
                dp[sum] ||
                dp[sum - num];
        }
    }

    return dp[target];
}


/* ============================================================
   13. INTERVAL DP
   ============================================================

   Typical problems:

       Matrix Chain Multiplication
       Burst Balloons
       Palindrome Partitioning
       Strange Printer

   General state:

       dp[left][right]

   Meaning:

       Best answer for interval [left, right]

   General pattern:

       for (length ...)
           for (left ...)
               right = ...

               for (split ...)
                   dp[left][right] =
                       best(...)
*/


function intervalDPSkeleton(
    n: number
): number {
    const dp = Array.from(
        { length: n },
        () => new Array<number>(n).fill(0)
    );

    for (let length = 2; length <= n; length++) {
        for (let left = 0;
             left + length - 1 < n;
             left++) {

            const right =
                left + length - 1;

            for (let split = left;
                 split < right;
                 split++) {

                // dp[left][right] =
                //     best(
                //         dp[left][split],
                //         dp[split + 1][right]
                //     );
            }
        }
    }

    return dp[0][n - 1];
}


/* ============================================================
   14. TREE DP
   ============================================================

   Typical idea:

       Solve children first,
       then combine their results.

   Example:

       House Robber III

   State:

       [robThis, skipThis]

   This is fundamentally:

       DFS + DP

   The DP state belongs to a TREE NODE.
*/


interface TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
}


function robTree(
    root: TreeNode | null
): number {
    function dfs(
        node: TreeNode | null
    ): [number, number] {

        if (node === null) {
            return [0, 0];
        }

        const [leftRob, leftSkip] =
            dfs(node.left);

        const [rightRob, rightSkip] =
            dfs(node.right);

        const rob =
            node.val +
            leftSkip +
            rightSkip;

        const skip =
            Math.max(leftRob, leftSkip) +
            Math.max(rightRob, rightSkip);

        return [rob, skip];
    }

    const [rob, skip] = dfs(root);

    return Math.max(rob, skip);
}


/* ============================================================
   15. DAG DP
   ============================================================

   Dynamic Programming does NOT require arrays.

   On a DAG:

       dp[node]

   can represent the best result reaching that node.

   Important connection:

       DAG
       +
       Topological Order
       =
       DP

   Example:

       Longest path in a DAG.
*/


function longestPathDAG(
    n: number,
    edges: Array<[number, number]>
): number {
    const graph: number[][] =
        Array.from(
            { length: n },
            () => []
        );

    const indegree =
        new Array<number>(n).fill(0);

    for (const [u, v] of edges) {
        graph[u].push(v);
        indegree[v]++;
    }

    const queue: number[] = [];

    for (let i = 0; i < n; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }

    const dp =
        new Array<number>(n).fill(0);

    let answer = 0;

    let head = 0;

    while (head < queue.length) {
        const node = queue[head++];

        answer = Math.max(
            answer,
            dp[node]
        );

        for (const next of graph[node]) {
            dp[next] = Math.max(
                dp[next],
                dp[node] + 1
            );

            indegree[next]--;

            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    return answer;
}


/* ============================================================
   16. BITMASK DP
   ============================================================

   Used when:

       n is small

   and state depends on:

       which elements have been selected.

   State:

       dp[mask]

   Example:

       Traveling Salesman Problem

   State:

       dp[mask][i]

   Meaning:

       Minimum cost to visit
       all nodes in mask
       and finish at i.
*/


function bitmaskDPSkeleton(
    n: number
): number {
    const totalMasks = 1 << n;

    const dp = Array.from(
        { length: totalMasks },
        () => new Array<number>(n)
            .fill(Infinity)
    );

    // Starting from node 0
    dp[1][0] = 0;

    for (let mask = 0;
         mask < totalMasks;
         mask++) {

        for (let current = 0;
             current < n;
             current++) {

            if (dp[mask][current] === Infinity) {
                continue;
            }

            for (let next = 0;
                 next < n;
                 next++) {

                if (mask & (1 << next)) {
                    continue;
                }

                const nextMask =
                    mask | (1 << next);

                // dp[nextMask][next] =
                //     min(...);
            }
        }
    }

    return 0;
}


/* ============================================================
   17. DP WITH STATE MACHINE
   ============================================================

   Common in stock problems.

   Example states:

       hold
       sold
       cooldown

   General idea:

       dp[i][state]

   Transition between states.

   Senior interview insight:

       Many "complicated" DP problems
       are simply finite-state machines.
*/


function maxProfitCooldown(
    prices: number[]
): number {
    let hold = -Infinity;
    let sold = 0;
    let cooldown = 0;

    for (const price of prices) {
        const previousHold = hold;
        const previousSold = sold;
        const previousCooldown = cooldown;

        hold = Math.max(
            previousHold,
            previousCooldown - price
        );

        sold =
            previousHold + price;

        cooldown =
            Math.max(
                previousCooldown,
                previousSold
            );
    }

    return Math.max(
        sold,
        cooldown
    );
}


/* ============================================================
   18. DP PATTERN RECOGNITION
   ============================================================

   Question asks:

   "How many ways?"

       -> Counting DP

   "Minimum cost?"

       -> Min DP

   "Maximum profit/value?"

       -> Max DP

   "Is it possible?"

       -> Boolean DP

   "Longest / shortest?"

       -> Optimization DP


   Common signals:

       - choose / skip
       - take / don't take
       - minimum / maximum
       - number of ways
       - subsequence
       - substring
       - transform
       - partition
       - interval
       - grid
       - repeated subproblem
*/


/* ============================================================
   19. TOP-DOWN vs BOTTOM-UP
   ============================================================

   TOP-DOWN

       Problem
          |
          v
       DFS
          |
          v
       Memoization


   BOTTOM-UP

       Base cases
          |
          v
       Smaller states
          |
          v
       Larger states


   Top-Down advantages:

       + Natural to derive
       + Computes only reachable states
       + Good for complex state spaces

   Bottom-Up advantages:

       + No recursion stack
       + Often faster
       + Easier space optimization
       + Better cache locality
*/


/* ============================================================
   20. SENIOR INTERVIEW CHECKLIST
   ============================================================

   Before coding:

       [ ] What is the state?
       [ ] What does each state mean?
       [ ] What are the choices?
       [ ] What is the transition?
       [ ] What are the base cases?
       [ ] Are states independent?
       [ ] What is the dependency direction?
       [ ] Can I use rolling array?
       [ ] Can I reduce dimensions?
       [ ] Is there a greedy alternative?
       [ ] Can binary search optimize the DP?
       [ ] Is this actually a graph / DAG problem?


   After coding:

       [ ] Test smallest input
       [ ] Test empty input
       [ ] Test one element
       [ ] Test impossible case
       [ ] Test duplicate values
       [ ] Test maximum constraint
       [ ] Explain Time Complexity
       [ ] Explain Space Complexity
*/


/* ============================================================
   21. SENIOR-LEVEL DP OPTIMIZATION MAP
   ============================================================

   O(n²)
      |
      +-- Can we binary search?
      |       |
      |       +-- LIS -> O(n log n)
      |
      +-- Can we exploit monotonicity?
      |
      +-- Monotonic Queue
      |
      +-- Divide & Conquer DP
      |
      +-- Knuth Optimization
      |
      +-- Convex Hull Trick
      |
      +-- Bitset optimization
      |
      +-- State compression


   Interview expectation:

       Don't immediately jump to advanced optimization.

       First produce a correct DP.

       Then ask:

           "Can we optimize the transition?"
*/


/* ============================================================
   22. MASTER TEMPLATE
   ============================================================

   function solve(input): output {

       // 1. Define state

       // 2. Initialize base cases

       // 3. Iterate states in dependency order

       // 4. Apply transition

       // 5. Return final state
   }


   Interview explanation:

       "I define dp[...] as ..."

       "For every state, I have two choices..."

       "Therefore the transition is ..."

       "The base case is ..."

       "The states depend on ..., so I iterate ..."

       "This gives O(...) time and O(...) space."

       "We can reduce the space to O(...) because
        each state only depends on ..."


   THIS is the most important skill:

       Don't memorize the solution.

       Derive the solution from the state.
*/


/* ============================================================
   23. PRACTICE ORDER
   ============================================================

   LEVEL 1 — Linear DP

       Climbing Stairs
       Min Cost Climbing Stairs
       House Robber
       House Robber II
       Decode Ways


   LEVEL 2 — Knapsack

       0/1 Knapsack
       Partition Equal Subset Sum
       Target Sum
       Coin Change
       Coin Change II


   LEVEL 3 — Grid

       Unique Paths
       Minimum Path Sum
       Triangle
       Dungeon Game


   LEVEL 4 — Sequence DP

       LIS
       LCS
       Edit Distance
       Longest Palindromic Subsequence


   LEVEL 5 — Interval DP

       Matrix Chain Multiplication
       Burst Balloons
       Strange Printer


   LEVEL 6 — Advanced

       Stock State Machine
       Tree DP
       DAG DP
       Bitmask DP
       Digit DP


   LEVEL 7 — Optimization

       O(n²) -> O(n log n)
       Monotonic Queue
       Divide & Conquer DP
       Convex Hull Trick
       Knuth Optimization
*/


/* ============================================================
   END
   ============================================================ */

```