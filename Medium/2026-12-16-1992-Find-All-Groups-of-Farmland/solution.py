class Solution:
    def findFarmland(self, land: List[List[int]]) -> List[List[int]]:
        m, n = len(land), len(land[0])
        result = []
        
        for i in range(m):
            for j in range(n):
                if land[i][j] == 1:
                    r1, c1 = i, j
                    while i < m and land[i][j] == 1:
                        i += 1
                    while j < n and land[r1][j] == 1:
                        j += 1
                    result.append([r1, c1, i - 1, j - 1])
        
        return result