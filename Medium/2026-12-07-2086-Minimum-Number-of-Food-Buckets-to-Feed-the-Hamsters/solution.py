class Solution:
    def minimumBuckets(self, hamsters: str) -> int:
        n = len(hamsters)
        buckets = 0
        i = 0
        
        while i < n:
            if hamsters[i] == 'H':
                if i > 0 and hamsters[i - 1] == 'B':
                    i += 1
                    continue
                if i < n - 1 and hamsters[i + 1] == 'H':
                    if i + 2 < n and hamsters[i + 2] == '.':
                        buckets += 1
                        i += 2
                    else:
                        return -1
                elif i < n - 1 and hamsters[i + 1] == '.':
                    buckets += 1
                    i += 2
                else:
                    return -1
            else:
                i += 1
        
        return buckets