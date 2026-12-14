# Count Fertile Pyramids in a Land (Hard)

**Problem ID:** 2088  
**Date:** 2026-12-14  
**Link:** https://leetcode.com/problems/count-fertile-pyramids-in-a-land/

## Approach

To solve the problem of counting fertile pyramids and inverse pyramids in a grid, we can utilize a dynamic programming approach that focuses on calculating the maximum possible height of pyramids and inverse pyramids for each cell in the grid.

### Main Idea:
1. **Dynamic Programming Tables**: We will maintain two 2D arrays, `pyramid_height` and `inverse_pyramid_height`, where:
   - `pyramid_height[i][j]` stores the maximum height of a pyramid with apex at cell `(i, j)`.
   - `inverse_pyramid_height[i][j]` stores the maximum height of an inverse pyramid with apex at cell `(i, j)`.

2. **Pyramid Calculation**:
   - For each fertile cell `(i, j)`, if it is fertile (i.e., `grid[i][j] == 1`), we check the cells directly below it in the next row to determine the maximum height of the pyramid that can be formed with `(i, j)` as the apex. Specifically, we look at `pyramid_height[i + 1][j - 1]` and `pyramid_height[i + 1][j + 1]` to compute the height of the pyramid that can be built from that apex.

3. **Inverse Pyramid Calculation**:
   - Similarly, for inverse pyramids, we check the cells directly above it in the previous row. For a cell `(i, j)`, we check `inverse_pyramid_height[i - 1][j - 1]` and `inverse_pyramid_height[i - 1][j + 1]` to compute the height of the inverse pyramid.

4. **Counting Valid Pyramids**:
   - After calculating the heights, we can count the number of valid pyramids and inverse pyramids. A pyramid or inverse pyramid is valid if its height is greater than 1. The number of pyramids with height `h` is `h - 1` (as it includes pyramids of height 2 to `h`).

### Data Structures:
- Two 2D arrays (`pyramid_height` and `inverse_pyramid_height`) of size `m x n` to store the heights of pyramids and inverse pyramids.

### Complexity:
- **Time Complexity**: O(m * n), where `m` is the number of rows and `n` is the number of columns. We traverse each cell of the grid a constant number of times.
- **Space Complexity**: O(m * n) for the two height arrays. However, since we only need the current and the previous row to compute the heights, we can optimize the space complexity to O(n) by using a rolling array technique.

### Summary:
By systematically calculating the maximum heights of pyramids and inverse pyramids for each cell in the grid using dynamic programming, we can efficiently count the total number of valid plots. This approach ensures that we adhere to the constraints and efficiently handle the maximum grid size.
