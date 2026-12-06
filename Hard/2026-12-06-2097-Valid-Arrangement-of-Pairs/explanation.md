# Valid Arrangement of Pairs (Hard)

**Problem ID:** 2097  
**Date:** 2026-12-06  
**Link:** https://leetcode.com/problems/valid-arrangement-of-pairs/

## Approach

To solve the problem of finding a valid arrangement of pairs, we can leverage the concept of graph traversal, specifically using an Eulerian path approach. Each pair can be treated as a directed edge in a graph where the first element of the pair is the starting vertex and the second element is the ending vertex.

### Key Steps in the Approach:

1. **Graph Representation**:
   - Use a dictionary (or hashmap) to represent the adjacency list of the graph, where each key is a starting point and its value is a list of corresponding endpoints. This allows us to easily traverse from one vertex to its connected vertices.

2. **Degree Counting**:
   - Maintain a count of the in-degrees and out-degrees for each vertex. For a valid arrangement to exist, the in-degree and out-degree of each vertex must be equal, except for at most one vertex which can have an out-degree greater by one (the starting point of the Eulerian path).

3. **Hierholzer's Algorithm**:
   - Implement Hierholzer's algorithm to find the Eulerian path. This involves:
     - Starting from any vertex with a non-zero out-degree.
     - Using a stack to perform a depth-first traversal of the graph, pushing vertices onto the stack until you reach a vertex with no remaining edges.
     - Once a dead-end is reached, backtrack using the stack to construct the valid arrangement.

4. **Output Construction**:
   - As we backtrack, we can construct the result by popping elements from the stack, ensuring that we maintain the order of the pairs as required.

### Data Structures:
- A dictionary for the adjacency list to represent the graph.
- A stack for managing the traversal in Hierholzer's algorithm.
- Additional dictionaries or counters for tracking in-degrees and out-degrees.

### Complexity:
- **Time Complexity**: O(n), where n is the number of pairs. Each pair is processed once during the graph construction and traversal.
- **Space Complexity**: O(n) for storing the graph and the stack.

This approach ensures that we can efficiently find a valid arrangement of pairs while adhering to the constraints provided in the problem statement. The guarantee that a valid arrangement exists simplifies our task, allowing us to focus on the traversal without needing to handle edge cases for invalid inputs.
