class Solution {
    public int longestNonDecreasing(nums) {
        int n = nums.length;
        if (n == 0) return 0;

        int maxLength = 1;
        int left = 0;
        int right = 1;
        int replaceCount = 0;

        while (right < n) {
            if (nums[right] >= nums[right - 1]) {
                maxLength = Math.max(maxLength, right - left + 1);
            } else {
                replaceCount++;
                if (replaceCount > 1) {
                    while (left < right && nums[left] <= nums[right - 1]) {
                        left++;
                    }
                    left++;
                    replaceCount--;
                }
            }
            right++;
        }

        return maxLength;
    }
}