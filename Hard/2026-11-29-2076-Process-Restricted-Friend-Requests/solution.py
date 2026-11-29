class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [1] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, x, y):
        rootX = self.find(x)
        rootY = self.find(y)
        if rootX != rootY:
            if self.rank[rootX] > self.rank[rootY]:
                self.parent[rootY] = rootX
            elif self.rank[rootX] < self.rank[rootY]:
                self.parent[rootX] = rootY
            else:
                self.parent[rootY] = rootX
                self.rank[rootX] += 1

def can_be_friends(uf, u, v, restrictions):
    for x, y in restrictions:
        if (uf.find(u) == uf.find(x) and uf.find(v) == uf.find(y)) or (uf.find(u) == uf.find(y) and uf.find(v) == uf.find(x)):
            return False
    return True

class Solution:
    def friendRequests(self, n: int, restrictions: List[List[int]], requests: List[List[int]]) -> List[bool]:
        uf = UnionFind(n)
        result = []
        
        for u, v in requests:
            if can_be_friends(uf, u, v, restrictions):
                result.append(True)
                uf.union(u, v)
            else:
                result.append(False)
        
        return result