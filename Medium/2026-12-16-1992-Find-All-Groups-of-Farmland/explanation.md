# Find All Groups of Farmland (Medium)

**Problem ID:** 1992  
**Date:** 2026-12-16  
**Link:** https://leetcode.com/problems/find-all-groups-of-farmland/

## Approach

To solve the problem of finding all groups of farmland in a binary matrix, we can adopt the following approach:

### Problem Breakdown
1. **Understanding Groups**: Each group of farmland is represented by contiguous blocks of `1`s in the matrix. Each group is rectangular and isolated from others, meaning no two groups share an edge.

2. **Identifying Rectangles**: For each `1` encountered, we need to determine the top-left and bottom-right corners of the rectangle that forms the group of farmland.

### Approach
1. **Iterate through the Matrix**: We will traverse the matrix using a nested loop. For each cell `(i, j)`, if we find a `1` that hasn't been visited, we have identified a new group.

2. **Determine Rectangle Corners**:
   - **Top-Left Corner**: This is simply the coordinates `(i, j)` where the `1` is found.
   - **Bottom-Right Corner**: To find the bottom-right corner, we can expand downwards and rightwards until we encounter `0`s or the edges of the matrix. This will give us the dimensions of the rectangle.

3. **Marking Visited Cells**: As we identify a group, we should mark all cells within the rectangle as visited (or change them to `0`) to avoid counting them again in subsequent iterations.

4. **Store Results**: For each group identified, we will store the coordinates of the top-left and bottom-right corners in a result list.

### Data Structures
- A list to store the results, where each entry is a list of four integers representing the corners of a group.
- The input matrix itself can be modified in place to mark visited cells, or we can maintain a separate matrix to track visited cells.

### Complexity
- **Time Complexity**: O(m * n), where `m` is the number of rows and `n` is the number of columns in the matrix. Each cell is visited at most once.
- **Space Complexity**: O(k), where `k` is the number of groups found, as we store the coordinates of each group in the result list. The auxiliary space for marking visited cells is O(1) if we modify the input matrix directly.

### Summary
By systematically traversing the matrix and identifying rectangles of farmland, we can efficiently gather the required coordinates of each group. The approach ensures that we respect the constraints of the problem while maintaining a clear and concise solution.
