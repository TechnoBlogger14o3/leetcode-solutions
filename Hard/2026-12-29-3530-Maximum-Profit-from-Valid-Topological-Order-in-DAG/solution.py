from collections import defaultdict, deque
from itertools import permutations

class Solution:
    def maximumProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        graph = defaultdict(list)
        indegree = [0] * n
        
        for u, v in edges:
            graph[u].append(v)
            indegree[v] += 1
        
        def topological_sort():
            queue = deque()
            for i in range(n):
                if indegree[i] == 0:
                    queue.append(i)
            order = []
            while queue:
                node = queue.popleft()
                order.append(node)
                for neighbor in graph[node]:
                    indegree[neighbor] -= 1
                    if indegree[neighbor] == 0:
                        queue.append(neighbor)
            return order if len(order) == n else []
        
        order = topological_sort()
        if not order:
            return 0
        
        max_profit = 0
        for perm in permutations(order):
            profit = sum(score[perm[i]] * (i + 1) for i in range(n))
            max_profit = max(max_profit, profit)
        
        return max_profit