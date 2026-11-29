import java.util.*;

public class Solution {
    public boolean[] friendRequests(int n, int[][] restrictions, int[][] requests) {
        UnionFind uf = new UnionFind(n);
        Set<String> restrictedPairs = new HashSet<>();
        
        for (int[] restriction : restrictions) {
            restrictedPairs.add(restriction[0] + "," + restriction[1]);
            restrictedPairs.add(restriction[1] + "," + restriction[0]);
        }
        
        boolean[] result = new boolean[requests.length];
        
        for (int i = 0; i < requests.length; i++) {
            int u = requests[i][0];
            int v = requests[i][1];
            if (uf.connected(u, v) || canBeFriends(u, v, restrictedPairs, uf)) {
                result[i] = true;
                uf.union(u, v);
            } else {
                result[i] = false;
            }
        }
        
        return result;
    }
    
    private boolean canBeFriends(int u, int v, Set<String> restrictedPairs, UnionFind uf) {
        for (int i = 0; i < uf.parent.length; i++) {
            if (uf.connected(u, i) && restrictedPairs.contains(i + "," + v)) {
                return false;
            }
            if (uf.connected(v, i) && restrictedPairs.contains(i + "," + u)) {
                return false;
            }
        }
        return true;
    }
    
    private static class UnionFind {
        int[] parent;
        int[] rank;

        public UnionFind(int size) {
            parent = new int[size];
            rank = new int[size];
            for (int i = 0; i < size; i++) {
                parent[i] = i;
                rank[i] = 1;
            }
        }

        public int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        }

        public void union(int x, int y) {
            int rootX = find(x);
            int rootY = find(y);
            if (rootX != rootY) {
                if (rank[rootX] > rank[rootY]) {
                    parent[rootY] = rootX;
                } else if (rank[rootX] < rank[rootY]) {
                    parent[rootX] = rootY;
                } else {
                    parent[rootY] = rootX;
                    rank[rootX]++;
                }
            }
        }

        public boolean connected(int x, int y) {
            return find(x) == find(y);
        }
    }
}