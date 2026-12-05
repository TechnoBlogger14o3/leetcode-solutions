class Solution {
    public String removeAdjacent(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (sb.length() > 0) {
                char last = sb.charAt(sb.length() - 1);
                if (Math.abs(last - c) == 1 || (last == 'a' && c == 'z') || (last == 'z' && c == 'a')) {
                    sb.deleteCharAt(sb.length() - 1);
                    continue;
                }
            }
            sb.append(c);
        }
        return sb.toString();
    }
}