class Solution:
    def minCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)
        prefix_sum = [0] * (n + 1)
        cost_sum = [0] * (n + 1)
        
        for i in range(n):
            prefix_sum[i + 1] = prefix_sum[i] + nums[i]
            cost_sum[i + 1] = cost_sum[i] + cost[i]
        
        def calculate_cost(l: int, r: int, subarray_index: int) -> int:
            total_sum = prefix_sum[r + 1] - prefix_sum[l]
            total_cost = cost_sum[r + 1] - cost_sum[l]
            return (total_sum + k * subarray_index) * total_cost
        
        dp = [float('inf')] * (n + 1)
        dp[0] = 0
        
        for i in range(1, n + 1):
            for j in range(i):
                dp[i] = min(dp[i], dp[j] + calculate_cost(j, i - 1, i - j))
        
        return dp[n]