class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        n, m = len(s), len(t)
        
        def is_subsequence(s, t):
            it = iter(t)
            return all(char in it for char in s)

        if is_subsequence(s, t):
            return True
        
        for i in range(n):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                if s[i] != c:
                    new_s = s[:i] + c + s[i+1:]
                    if is_subsequence(new_s, t):
                        return True
        
        return False