import java.util.*;

public class Solution {
    public List<List<Integer>> validArrangement(int[][] pairs) {
        Map<Integer, List<Integer>> graph = new HashMap<>();
        for (int[] pair : pairs) {
            graph.computeIfAbsent(pair[0], k -> new ArrayList<>()).add(pair[1]);
        }

        List<List<Integer>> result = new ArrayList<>();
        Stack<Integer> stack = new Stack<>();
        stack.push(pairs[0][0]);

        while (!stack.isEmpty()) {
            int node = stack.pop();
            while (graph.containsKey(node) && !graph.get(node).isEmpty()) {
                int nextNode = graph.get(node).remove(graph.get(node).size() - 1);
                stack.push(node);
                node = nextNode;
            }
            result.add(Arrays.asList(node, stack.isEmpty() ? -1 : stack.peek()));
        }

        Collections.reverse(result);
        return result;
    }
}