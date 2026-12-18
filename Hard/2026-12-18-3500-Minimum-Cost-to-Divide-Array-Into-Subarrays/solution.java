import java.util.Arrays;

public class Solution {
    public long minCost(int[] nums, int[] cost, int k) {
        int n = nums.length;
        long[][] dp = new long[n + 1][n + 1];
        long[] prefixSum = new long[n + 1];
        long[] prefixCost = new long[n + 1];

        for (int i = 1; i <= n; i++) {
            prefixSum[i] = prefixSum[i - 1] + nums[i - 1];
            prefixCost[i] = prefixCost[i - 1] + cost[i - 1];
        }

        for (int i = 1; i <= n; i++) {
            dp[i][1] = (prefixSum[i] + k) * prefixCost[i];
            for (int j = 2; j <= i; j++) {
                for (int l = 1; l <= i; l++) {
                    long currentCost = (prefixSum[i] - prefixSum[l - 1] + k * j) * (prefixCost[i] - prefixCost[l - 1]);
                    dp[i][j] = Math.min(dp[i][j], dp[l - 1][j - 1] + currentCost);
                }
            }
        }

        long result = Long.MAX_VALUE;
        for (int j = 1; j <= n; j++) {
            result = Math.min(result, dp[n][j]);
        }

        return result;
    }
}