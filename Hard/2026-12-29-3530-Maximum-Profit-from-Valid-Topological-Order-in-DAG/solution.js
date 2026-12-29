class Solution {
    maximumProfit(n, edges, score) {
        const graph = Array.from({ length: n }, () => []);
        const indegree = Array(n).fill(0);
        
        for (const [u, v] of edges) {
            graph[u].push(v);
            indegree[v]++;
        }
        
        const dp = Array(n).fill(0);
        const topologicalOrder = [];
        const queue = [];
        
        for (let i = 0; i < n; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }
        
        while (queue.length) {
            const node = queue.shift();
            topologicalOrder.push(node);
            for (const neighbor of graph[node]) {
                indegree[neighbor]--;
                if (indegree[neighbor] === 0) {
                    queue.push(neighbor);
                }
            }
        }
        
        const m = topologicalOrder.length;
        const sortedScores = score.slice().sort((a, b) => b - a);
        
        for (let i = 0; i < m; i++) {
            const node = topologicalOrder[i];
            dp[node] = sortedScores[i] * (i + 1);
            for (const neighbor of graph[node]) {
                dp[neighbor] = Math.max(dp[neighbor], dp[node]);
            }
        }
        
        return dp.reduce((acc, val) => acc + val, 0);
    }
}