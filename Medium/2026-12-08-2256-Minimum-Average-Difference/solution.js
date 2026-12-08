var minimumAverageDifference = function(nums) {
    const n = nums.length;
    let totalSum = nums.reduce((a, b) => a + b, 0);
    let leftSum = 0;
    let minDiff = Infinity;
    let minIndex = -1;

    for (let i = 0; i < n; i++) {
        leftSum += nums[i];
        const leftAvg = Math.floor(leftSum / (i + 1));
        const rightAvg = i === n - 1 ? 0 : Math.floor((totalSum - leftSum) / (n - i - 1));
        const diff = Math.abs(leftAvg - rightAvg);

        if (diff < minDiff) {
            minDiff = diff;
            minIndex = i;
        }
    }

    return minIndex;
};