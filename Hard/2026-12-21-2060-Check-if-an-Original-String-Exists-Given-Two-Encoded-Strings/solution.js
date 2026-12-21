var possiblyEquals = function(s1, s2) {
    const dp = Array.from({ length: s1.length + 1 }, () => Array(s2.length + 1).fill(false));
    dp[0][0] = true;

    const getLength = (s) => {
        let len = 0;
        for (let i = 0; i < s.length; i++) {
            if (isNaN(s[i])) len++;
            else len += parseInt(s[i]);
        }
        return len;
    };

    const check = (i, j, len1, len2) => {
        if (len1 < 0 || len2 < 0) return false;
        return dp[len1][len2] || (i < s1.length && j < s2.length && s1[i] === s2[j]);
    };

    for (let i = 0; i <= s1.length; i++) {
        for (let j = 0; j <= s2.length; j++) {
            if (i > 0 && isNaN(s1[i - 1])) {
                dp[i][j] = check(i - 1, j, i - 1, j);
            }
            if (j > 0 && isNaN(s2[j - 1])) {
                dp[i][j] = dp[i][j] || check(i, j - 1, i, j - 1);
            }
            if (i > 0 && !isNaN(s1[i - 1])) {
                for (let k = 1; k <= 3 && i - k >= 0; k++) {
                    if (!isNaN(s1[i - k])) {
                        dp[i][j] = dp[i][j] || check(i - k, j, i - k, j);
                    }
                }
            }
            if (j > 0 && !isNaN(s2[j - 1])) {
                for (let k = 1; k <= 3 && j - k >= 0; k++) {
                    if (!isNaN(s2[j - k])) {
                        dp[i][j] = dp[i][j] || check(i, j - k, i, j - k);
                    }
                }
            }
        }
    }

    return dp[s1.length][s2.length];
};