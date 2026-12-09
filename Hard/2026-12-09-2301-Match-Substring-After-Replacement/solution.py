class Solution:
    def matchSubstring(self, s: str, sub: str, mappings: List[List[str]]) -> bool:
        from collections import defaultdict
        
        # Create a mapping from old characters to new characters
        mapping_dict = defaultdict(set)
        for old, new in mappings:
            mapping_dict[old].add(new)
        
        # Function to check if a modified version of sub can match a part of s
        def can_match(start: int) -> bool:
            for i in range(len(sub)):
                if start + i >= len(s):
                    return False
                if s[start + i] != sub[i] and sub[i] not in mapping_dict or s[start + i] not in mapping_dict[sub[i]]:
                    return False
            return True
        
        # Check all possible starting positions in s
        for i in range(len(s) - len(sub) + 1):
            if can_match(i):
                return True
        
        return False