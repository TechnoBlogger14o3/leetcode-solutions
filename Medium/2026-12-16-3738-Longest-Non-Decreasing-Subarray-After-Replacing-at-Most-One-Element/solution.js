var longestNonDecreasing = function(nums) {
    let n = nums.length;
    let maxLength = 1;
    let left = 0;
    let right = 0;
    let replaced = false;

    while (right < n) {
        if (right > 0 && nums[right] < nums[right - 1]) {
            if (replaced) {
                left = right - 1;
                while (left > 0 && nums[left] >= nums[left - 1]) {
                    left--;
                }
            }
            replaced = true;
        }
        maxLength = Math.max(maxLength, right - left + 1);
        right++;
    }

    return maxLength;
};