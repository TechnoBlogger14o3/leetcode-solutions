class Solution:
    def smallestStringWithSwaps(self, s: str, pairs: List[List[int]]) -> str:
        from collections import defaultdict
        
        def find(parent, x):
            if parent[x] != x:
                parent[x] = find(parent, parent[x])
            return parent[x]

        def union(parent, rank, x, y):
            rootX = find(parent, x)
            rootY = find(parent, y)
            if rootX != rootY:
                if rank[rootX] > rank[rootY]:
                    parent[rootY] = rootX
                elif rank[rootX] < rank[rootY]:
                    parent[rootX] = rootY
                else:
                    parent[rootY] = rootX
                    rank[rootX] += 1

        n = len(s)
        parent = list(range(n))
        rank = [0] * n

        for x, y in pairs:
            union(parent, rank, x, y)

        components = defaultdict(list)
        for i in range(n):
            root = find(parent, i)
            components[root].append(i)

        result = list(s)
        for indices in components.values():
            chars = sorted(result[i] for i in indices)
            indices.sort()
            for i, char in zip(indices, chars):
                result[i] = char

        return ''.join(result)