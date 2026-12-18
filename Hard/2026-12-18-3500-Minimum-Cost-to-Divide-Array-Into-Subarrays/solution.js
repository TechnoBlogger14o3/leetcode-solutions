var minCost = function(nums, cost, k) {
    const n = nums.length;
    const prefixSum = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);
    
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }
    
    const calculateCost = (l, r, subarrayIndex) => {
        const sum = prefixSum[r + 1] - prefixSum[l];
        const totalCost = prefixCost[r + 1] - prefixCost[l];
        return (sum + k * subarrayIndex) * totalCost;
    };
    
    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let i = 0; i < n; i++) {
        let currentSum = 0;
        let currentCost = 0;
        for (let j = i; j < n; j++) {
            currentSum += nums[j];
            currentCost += cost[j];
            const subarrayIndex = j - i + 1;
            dp[j + 1] = Math.min(dp[j + 1], dp[i] + (currentSum + k * subarrayIndex) * currentCost);
        }
    }
    
    return dp[n];
};