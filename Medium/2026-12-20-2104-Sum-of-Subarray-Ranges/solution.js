var subArrayRanges = function(nums) {
    const n = nums.length;
    let sum = 0;

    for (let i = 0; i < n; i++) {
        let max = nums[i];
        let min = nums[i];
        for (let j = i; j < n; j++) {
            max = Math.max(max, nums[j]);
            min = Math.min(min, nums[j]);
            sum += max - min;
        }
    }

    return sum;
};