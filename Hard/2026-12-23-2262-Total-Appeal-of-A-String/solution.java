class Solution {
    public long appealSum(String s) {
        long totalAppeal = 0;
        int n = s.length();
        int[] lastIndex = new int[26];
        
        for (int i = 0; i < n; i++) {
            int charIndex = s.charAt(i) - 'a';
            totalAppeal += (i + 1) - lastIndex[charIndex];
            lastIndex[charIndex] = i + 1;
        }
        
        return totalAppeal;
    }
}