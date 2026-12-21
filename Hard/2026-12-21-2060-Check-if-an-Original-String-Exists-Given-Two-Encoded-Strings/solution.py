class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        def dfs(i, j, count1, count2):
            if i == len(s1) and j == len(s2):
                return count1 == count2
            if i < len(s1) and s1[i].isdigit():
                num = 0
                while i < len(s1) and s1[i].isdigit():
                    num = num * 10 + int(s1[i])
                    i += 1
                return (dfs(i, j, count1 + num, count2) or
                        dfs(i, j, count1, count2 + num))
            if j < len(s2) and s2[j].isdigit():
                num = 0
                while j < len(s2) and s2[j].isdigit():
                    num = num * 10 + int(s2[j])
                    j += 1
                return (dfs(i, j, count1 + num, count2) or
                        dfs(i, j, count1, count2 + num))
            if count1 > 0 and count2 > 0:
                return (dfs(i + 1, j, count1 - 1, count2) or
                        dfs(i, j + 1, count1, count2 - 1))
            return False
        
        return dfs(0, 0, 0, 0)