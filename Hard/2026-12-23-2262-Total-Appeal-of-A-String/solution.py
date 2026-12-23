class Solution:
    def appealSum(self, s: str) -> int:
        last_seen = {}
        total_appeal = 0
        n = len(s)
        
        for i in range(n):
            char = s[i]
            last_seen[char] = i
            total_appeal += (i + 1) * (n - i)
            for j in last_seen:
                total_appeal -= (last_seen[j] - i) * (n - last_seen[j])
        
        return total_appeal