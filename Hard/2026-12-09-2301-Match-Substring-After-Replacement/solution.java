import java.util.*;

public class Solution {
    public boolean canBeSubstring(String s, String sub, char[][] mappings) {
        Map<Character, Set<Character>> map = new HashMap<>();
        
        for (char[] mapping : mappings) {
            map.putIfAbsent(mapping[0], new HashSet<>());
            map.get(mapping[0]).add(mapping[1]);
        }

        for (int i = 0; i <= s.length() - sub.length(); i++) {
            if (matches(s.substring(i, i + sub.length()), sub, map)) {
                return true;
            }
        }
        
        return false;
    }

    private boolean matches(String sSub, String sub, Map<Character, Set<Character>> map) {
        boolean[] used = new boolean[256];
        
        for (int i = 0; i < sub.length(); i++) {
            char sChar = sSub.charAt(i);
            char subChar = sub.charAt(i);
            
            if (sChar == subChar) {
                continue;
            }
            
            if (map.containsKey(subChar)) {
                if (!map.get(subChar).contains(sChar)) {
                    return false;
                }
            } else {
                return false;
            }
        }
        
        return true;
    }
}