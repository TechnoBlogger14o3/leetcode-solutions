class Solution {
    public int longestArithSeqAfterChange(int[] nums) {
        int n = nums.length;
        int maxLength = 0;

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int diff = nums[j] - nums[i];
                int length = 2; // At least nums[i] and nums[j] form an arithmetic sequence
                int prev = nums[j];

                for (int k = j + 1; k < n; k++) {
                    if (nums[k] - prev == diff) {
                        length++;
                        prev = nums[k];
                    } else if (length > 2 && (nums[k] - prev) != diff) {
                        // Try changing nums[k] to fit the sequence
                        length++;
                        prev += diff; // Simulate the change
                    }
                }
                maxLength = Math.max(maxLength, length);
            }
        }

        return maxLength;
    }
}