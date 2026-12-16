class Solution:
    def longestNonDecreasing(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return 1
        
        max_length = 1
        left = 0
        count_replacements = 0
        
        for right in range(1, n):
            if nums[right] < nums[right - 1]:
                count_replacements += 1
            
            while count_replacements > 1:
                if nums[left] < nums[left + 1]:
                    left += 1
                else:
                    left += 1
                    count_replacements -= 1
            
            max_length = max(max_length, right - left + 1)
        
        return max_length