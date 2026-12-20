class Solution:
    def subArrayRanges(self, nums: List[int]) -> int:
        n = len(nums)
        sum_ranges = 0
        
        # Calculate the contribution of each element as a maximum
        max_contrib = 0
        stack = []
        for i in range(n):
            while stack and nums[stack[-1]] < nums[i]:
                j = stack.pop()
                max_contrib += nums[j] * (j - (stack[-1] if stack else -1)) * (i - j)
            stack.append(i)
        
        while stack:
            j = stack.pop()
            max_contrib += nums[j] * (j - (stack[-1] if stack else -1)) * (n - j)
        
        # Calculate the contribution of each element as a minimum
        min_contrib = 0
        stack = []
        for i in range(n):
            while stack and nums[stack[-1]] > nums[i]:
                j = stack.pop()
                min_contrib += nums[j] * (j - (stack[-1] if stack else -1)) * (i - j)
            stack.append(i)
        
        while stack:
            j = stack.pop()
            min_contrib += nums[j] * (j - (stack[-1] if stack else -1)) * (n - j)
        
        return max_contrib - min_contrib