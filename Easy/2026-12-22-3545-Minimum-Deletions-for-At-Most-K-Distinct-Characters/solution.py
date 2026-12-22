class Solution:
    def minDeletions(self, s: str, k: int) -> int:
        from collections import Counter
        
        freq = Counter(s)
        distinct_count = len(freq)
        
        if distinct_count <= k:
            return 0
        
        # Get the frequencies sorted in descending order
        frequencies = sorted(freq.values(), reverse=True)
        
        # We need to remove characters until we have at most k distinct characters
        deletions = 0
        for i in range(distinct_count - k):
            deletions += frequencies[i]
        
        return deletions