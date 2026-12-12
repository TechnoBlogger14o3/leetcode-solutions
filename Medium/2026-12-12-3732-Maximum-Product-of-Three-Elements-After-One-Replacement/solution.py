class Solution:
    def maximumProduct(self, nums: List[int]) -> int:
        nums.sort()
        n = len(nums)
        
        # Calculate the maximum product by replacing one element
        max_product = max(
            nums[n-1] * nums[n-2] * nums[n-3],  # Top three elements
            nums[0] * nums[1] * nums[n-1]       # Two smallest and the largest
        )
        
        # Consider replacing the smallest element with 10^5
        max_product_with_replacement = max(
            nums[n-1] * nums[n-2] * 100000,     # Replace smallest with 10^5
            nums[0] * nums[1] * 100000          # Replace second smallest with 10^5
        )
        
        return max(max_product, max_product_with_replacement)