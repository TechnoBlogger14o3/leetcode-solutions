class Solution:
    def arrayChange(self, nums: List[int], operations: List[List[int]]) -> List[int]:
        num_map = {num: num for num in nums}
        
        for old, new in operations:
            num_map[new] = num_map.pop(old)
        
        return list(num_map.values())