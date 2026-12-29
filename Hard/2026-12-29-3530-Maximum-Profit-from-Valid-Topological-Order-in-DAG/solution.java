import java.util.*;

public class Solution {
    public long maximumProfit(int n, int[][] edges, int[] score) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }
        int[] inDegree = new int[n];
        
        for (int[] edge : edges) {
            graph.get(edge[0]).add(edge[1]);
            inDegree[edge[1]]++;
        }
        
        long[] dp = new long[n];
        Queue<Integer> queue = new LinkedList<>();
        
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
                dp[i] = score[i];
            }
        }
        
        List<Long> profits = new ArrayList<>();
        
        while (!queue.isEmpty()) {
            int size = queue.size();
            List<Long> currentScores = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                int node = queue.poll();
                currentScores.add(dp[node]);
                for (int neighbor : graph.get(node)) {
                    dp[neighbor] = Math.max(dp[neighbor], dp[node] + score[neighbor]);
                    inDegree[neighbor]--;
                    if (inDegree[neighbor] == 0) {
                        queue.offer(neighbor);
                    }
                }
            }
            Collections.sort(currentScores, Collections.reverseOrder());
            for (int j = 0; j < currentScores.size(); j++) {
                profits.add(currentScores.get(j) * (j + 1));
            }
        }
        
        long maxProfit = 0;
        for (long profit : profits) {
            maxProfit += profit;
        }
        
        return maxProfit;
    }
}