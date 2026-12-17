var longestArithSeqAfterChange = function(nums) {
    const n = nums.length;
    let maxLength = 2;

    for (let i = 0; i < n; i++) {
        const dp = new Map();
        for (let j = i + 1; j < n; j++) {
            const diff = nums[j] - nums[i];
            const length = (dp.get(diff) || 1) + 1;
            dp.set(diff, length);
            maxLength = Math.max(maxLength, length);
        }
    }

    return maxLength;
};