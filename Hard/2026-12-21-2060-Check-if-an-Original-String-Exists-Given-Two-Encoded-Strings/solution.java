public class Solution {
    public boolean possiblyEquals(String s1, String s2) {
        int len1 = s1.length(), len2 = s2.length();
        boolean[][] dp = new boolean[len1 + 1][len2 + 1];
        dp[0][0] = true;

        for (int i = 0; i <= len1; i++) {
            for (int j = 0; j <= len2; j++) {
                if (i < len1 && Character.isLetter(s1.charAt(i))) {
                    if (j < len2 && Character.isLetter(s2.charAt(j))) {
                        dp[i + 1][j + 1] |= dp[i][j];
                    }
                    if (j < len2 && Character.isDigit(s2.charAt(j))) {
                        for (int k = 1; k <= 3 && j + k <= len2; k++) {
                            if (isValidLength(s2, j, k)) {
                                dp[i + 1][j + k] |= dp[i][j];
                            }
                        }
                    }
                } else if (i < len1 && Character.isDigit(s1.charAt(i))) {
                    for (int k = 1; k <= 3 && i + k <= len1; k++) {
                        if (isValidLength(s1, i, k)) {
                            if (j < len2 && Character.isLetter(s2.charAt(j))) {
                                dp[i + k][j + 1] |= dp[i][j];
                            }
                            if (j < len2 && Character.isDigit(s2.charAt(j))) {
                                for (int l = 1; l <= 3 && j + l <= len2; l++) {
                                    if (isValidLength(s2, j, l)) {
                                        dp[i + k][j + l] |= dp[i][j];
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return dp[len1][len2];
    }

    private boolean isValidLength(String s, int start, int length) {
        int num = Integer.parseInt(s.substring(start, start + length));
        return num > 0 && num <= 3;
    }
}