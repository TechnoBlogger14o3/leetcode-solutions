class Solution {
    public int countPyramids(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[][] up = new int[m][n];
        int[][] down = new int[m][n];
        int count = 0;

        // Calculate pyramidal plots
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) {
                    if (i == 0) {
                        up[i][j] = 1;
                    } else {
                        up[i][j] = Math.min(up[i - 1][j], Math.min(j > 0 ? up[i - 1][j - 1] : 0, j < n - 1 ? up[i - 1][j + 1] : 0)) + 1);
                    }
                    count += up[i][j] - 1; // Count pyramids greater than height 1
                }
            }
        }

        // Calculate inverse pyramidal plots
        for (int i = m - 1; i >= 0; i--) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) {
                    if (i == m - 1) {
                        down[i][j] = 1;
                    } else {
                        down[i][j] = Math.min(down[i + 1][j], Math.min(j > 0 ? down[i + 1][j - 1] : 0, j < n - 1 ? down[i + 1][j + 1] : 0)) + 1);
                    }
                    count += down[i][j] - 1; // Count inverse pyramids greater than height 1
                }
            }
        }

        return count;
    }
}