class Solution:
    def longestArithSeqAfterChange(self, nums: List[int]) -> int:
        n = len(nums)
        max_length = 2
        
        for i in range(n):
            for j in range(i + 1, n):
                diff = nums[j] - nums[i]
                count = 2
                prev = nums[j]
                
                for k in range(j + 1, n):
                    if nums[k] - prev == diff:
                        count += 1
                        prev = nums[k]
                
                max_length = max(max_length, count)
                
                # Check if we can change one element
                if j > 0:
                    change_count = 1
                    prev = nums[i] + diff
                    count = 1
                    
                    for k in range(i + 1, n):
                        if nums[k] == prev:
                            count += 1
                            prev += diff
                        elif change_count > 0:
                            change_count -= 1
                            count += 1
                            prev += diff
                    
                    max_length = max(max_length, count)
        
        return max_length