class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int n = s.length(), m = t.length();
        int i = 0, j = 0;
        
        while (i < n && j < m) {
            if (s.charAt(i) == t.charAt(j)) {
                i++;
            }
            j++;
        }
        
        if (i == n) return true; // s is already a subsequence of t
        
        for (int k = 0; k < n; k++) {
            char originalChar = s.charAt(k);
            for (char replacement = 'a'; replacement <= 'z'; replacement++) {
                if (replacement == originalChar) continue;
                
                s = s.substring(0, k) + replacement + s.substring(k + 1);
                i = 0;
                j = 0;
                
                while (i < n && j < m) {
                    if (s.charAt(i) == t.charAt(j)) {
                        i++;
                    }
                    j++;
                }
                
                if (i == n) return true; // found a valid subsequence
                
                s = s.substring(0, k) + originalChar + s.substring(k + 1); // revert back
            }
        }
        
        return false;
    }
}