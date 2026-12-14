class Solution:
    def countPyramids(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        dp_pyramid = [[0] * n for _ in range(m)]
        dp_inverse = [[0] * n for _ in range(m)]
        total_count = 0

        # Count pyramidal plots
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 1:
                    if r == 0:
                        dp_pyramid[r][c] = 1
                    else:
                        if c > 0 and c < n - 1:
                            dp_pyramid[r][c] = min(dp_pyramid[r - 1][c - 1], dp_pyramid[r - 1][c], dp_pyramid[r - 1][c + 1]) + 1
                        else:
                            dp_pyramid[r][c] = 1
                    total_count += dp_pyramid[r][c] - 1

        # Count inverse pyramidal plots
        for r in range(m - 1, -1, -1):
            for c in range(n):
                if grid[r][c] == 1:
                    if r == m - 1:
                        dp_inverse[r][c] = 1
                    else:
                        if c > 0 and c < n - 1:
                            dp_inverse[r][c] = min(dp_inverse[r + 1][c - 1], dp_inverse[r + 1][c], dp_inverse[r + 1][c + 1]) + 1
                        else:
                            dp_inverse[r][c] = 1
                    total_count += dp_inverse[r][c] - 1

        return total_count