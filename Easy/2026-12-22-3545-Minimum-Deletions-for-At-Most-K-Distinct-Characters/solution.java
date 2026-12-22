import java.util.HashMap;
import java.util.Map;

public class Solution {
    public int minDeletions(String s, int k) {
        Map<Character, Integer> frequencyMap = new HashMap<>();
        
        for (char c : s.toCharArray()) {
            frequencyMap.put(c, frequencyMap.getOrDefault(c, 0) + 1);
        }
        
        if (frequencyMap.size() <= k) {
            return 0;
        }
        
        int[] frequencies = frequencyMap.values().stream().mapToInt(i -> i).toArray();
        Arrays.sort(frequencies);
        
        int deletions = 0;
        for (int i = 0; i < frequencies.length - k; i++) {
            deletions += frequencies[i];
        }
        
        return deletions;
    }
}