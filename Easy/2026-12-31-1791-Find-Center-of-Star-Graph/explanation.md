# Find Center of Star Graph (Easy)

**Problem ID:** 1791  
**Date:** 2026-12-31  
**Link:** https://leetcode.com/problems/find-center-of-star-graph/

## Approach

To solve the problem of finding the center of a star graph, we can leverage the properties of the graph structure itself. A star graph has one central node that connects directly to all other nodes, while those other nodes only connect to the center. 

### Approach:

1. **Understanding the Input**: We are given a 2D array `edges`, where each sub-array represents an edge between two nodes. Since the graph is a star graph, one of the nodes in the edges will be the center node.

2. **Identifying the Center Node**: The center node will appear in multiple edges, specifically in `n-1` edges (where `n` is the total number of nodes). Therefore, the node that appears most frequently across the edges will be our center node.

3. **Data Structure**: We can use a simple counting mechanism:
   - Utilize a dictionary (or a hash map) to count the occurrences of each node in the edges.

4. **Iterate through Edges**: For each edge in the `edges` array, we will increment the count for both nodes involved in that edge.

5. **Determine the Center**: After populating the counts, the node with the maximum count (which will be `n-1`) is the center of the star graph.

### Complexity:
- **Time Complexity**: O(n), where n is the number of edges (or nodes, since edges = n - 1). We perform a single pass through the edges to count occurrences.
- **Space Complexity**: O(n) in the worst case for storing counts of each node.

This approach is efficient and straightforward, taking advantage of the unique structure of a star graph to identify the center node.
