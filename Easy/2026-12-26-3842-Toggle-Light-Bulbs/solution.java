import java.util.*;

class Solution {
    public List<Integer> toggleBulbs(int[] bulbs) {
        Set<Integer> onBulbs = new HashSet<>();
        
        for (int bulb : bulbs) {
            if (onBulbs.contains(bulb)) {
                onBulbs.remove(bulb);
            } else {
                onBulbs.add(bulb);
            }
        }
        
        List<Integer> result = new ArrayList<>(onBulbs);
        Collections.sort(result);
        return result;
    }
}