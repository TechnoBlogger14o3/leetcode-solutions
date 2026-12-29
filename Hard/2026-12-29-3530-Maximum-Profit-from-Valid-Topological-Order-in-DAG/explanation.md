# Maximum Profit from Valid Topological Order in DAG (Hard)

**Problem ID:** 3530  
**Date:** 2026-12-29  
**Link:** https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/

## Approach

To solve the problem of maximizing profit from a valid topological order in a Directed Acyclic Graph (DAG), we can follow a structured approach:

### Main Idea:
The goal is to determine an optimal topological order of the nodes such that the profit, calculated as the sum of the products of each node's score and its position in the order, is maximized. Since the graph is a DAG, we can leverage properties of topological sorting and dynamic programming.

### Approach:
1. **Topological Sorting**:
   - First, we need to compute a valid topological order of the nodes. This can be achieved using Kahn's algorithm or Depth-First Search (DFS). However, since we are interested in maximizing profit, we will consider the scores of the nodes while determining the order.

2. **Dynamic Programming**:
   - We can use a dynamic programming approach combined with a priority queue (or a sorted list) to determine the best order of processing nodes.
   - We maintain a DP array where `dp[i]` represents the maximum profit achievable by processing the first `i` nodes in the topological order.
   - As we process each node, we calculate its contribution to the profit based on its score and its position in the order.

3. **Greedy Positioning**:
   - To maximize profit, we should ideally process nodes with higher scores earlier in the order. Therefore, while performing the topological sort, we should prioritize nodes based on their scores.
   - This can be done by using a max-heap or sorting the nodes by their scores before assigning positions.

4. **Profit Calculation**:
   - For each node in the topologically sorted order, calculate the profit as `score[node] * position`. Update the DP array accordingly to keep track of the maximum profit.

### Data Structures:
- **Adjacency List**: To represent the graph.
- **Indegree Array**: To track the number of incoming edges for each node during the topological sort.
- **Max-Heap/Priority Queue**: To prioritize nodes with higher scores during processing.
- **DP Array**: To store the maximum profit achievable at each step.

### Complexity:
- **Time Complexity**: The overall complexity is O(n + m log n), where n is the number of nodes and m is the number of edges. The log n factor comes from the operations on the max-heap when processing nodes.
- **Space Complexity**: O(n + m) for storing the graph and the indegree array.

This approach ensures that we efficiently compute the maximum profit by leveraging the properties of DAGs and dynamic programming while considering the constraints of topological ordering.
