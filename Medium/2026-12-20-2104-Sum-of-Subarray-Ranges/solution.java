class Solution {
    public long subarrayRanges(int[] nums) {
        long totalRangeSum = 0;
        int n = nums.length;

        for (int i = 0; i < n; i++) {
            long maxContribution = 0;
            long minContribution = 0;
            for (int j = i; j < n; j++) {
                maxContribution = Math.max(maxContribution, nums[j]);
                minContribution = Math.min(minContribution, nums[j]);
                totalRangeSum += (maxContribution - minContribution);
            }
        }

        return totalRangeSum;
    }
}