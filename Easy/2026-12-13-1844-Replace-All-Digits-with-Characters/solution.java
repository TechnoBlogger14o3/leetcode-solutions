class Solution {
    public String replaceDigits(String s) {
        StringBuilder result = new StringBuilder();
        
        for (int i = 0; i < s.length(); i++) {
            char currentChar = s.charAt(i);
            result.append(currentChar);
            if (i % 2 == 1) {
                char previousChar = s.charAt(i - 1);
                int shiftValue = currentChar - '0';
                char newChar = shift(previousChar, shiftValue);
                result.setCharAt(result.length() - 1, newChar);
            }
        }
        
        return result.toString();
    }
    
    private char shift(char c, int x) {
        return (char) (c + x);
    }
}