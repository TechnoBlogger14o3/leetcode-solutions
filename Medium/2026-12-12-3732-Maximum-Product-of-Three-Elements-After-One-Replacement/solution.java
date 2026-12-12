class Solution {
    public int maximumProduct(int[] nums) {
        Arrays.sort(nums);
        int n = nums.length;
        
        // Calculate the maximum product by replacing one element
        int maxProduct1 = nums[n - 1] * nums[n - 2] * nums[n - 3]; // No replacement
        int maxProduct2 = nums[n - 1] * nums[n - 2] * Math.max(-100000, nums[n - 3]); // Replace smallest with -100000
        int maxProduct3 = nums[n - 1] * Math.max(100000, nums[n - 2]) * Math.max(100000, nums[n - 3]); // Replace two smallest with 100000
        
        return Math.max(maxProduct1, Math.max(maxProduct2, maxProduct3));
    }
}