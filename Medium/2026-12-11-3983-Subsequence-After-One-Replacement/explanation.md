# Subsequence After One Replacement (Medium)

**Problem ID:** 3983  
**Date:** 2026-12-11  
**Link:** https://leetcode.com/problems/subsequence-after-one-replacement/

## Approach

To solve the problem of determining whether string `s` can become a subsequence of string `t` after at most one character replacement in `s`, we can follow a systematic approach:

### Main Idea:
The core idea is to check if `s` can be transformed into a subsequence of `t` by replacing one character in `s`. We can achieve this by iterating through both strings and maintaining a pointer for `t` to track the current position in `t` while checking characters in `s`. 

### Steps:
1. **Initial Subsequence Check**: First, we check if `s` is already a subsequence of `t` without any replacements. This can be done using two pointers: one for `s` and one for `t`. If we can traverse all characters of `s` while matching them in order with `t`, we return `true`.

2. **Replacement Simulation**: If `s` is not a subsequence of `t`, we will simulate the replacement of each character in `s` one by one:
   - For each character in `s`, temporarily replace it with every possible lowercase letter (from 'a' to 'z').
   - For each modified version of `s`, check if it can form a subsequence of `t` using the same two-pointer technique.

3. **Efficiency Considerations**: Since the length of both strings can be up to \(10^5\), we need to ensure the solution is efficient. The two-pointer technique runs in linear time \(O(n + m)\), where \(n\) is the length of `s` and \(m\) is the length of `t`. Given that we may check up to 26 replacements (one for each letter), the worst-case scenario for checking subsequences after replacements is \(O(26 \times (n + m))\), which is manageable within the constraints.

### Data Structures:
- Two pointers for iterating through `s` and `t`.
- A temporary string or character array to simulate the replacement of characters in `s`.

### Complexity:
- **Time Complexity**: \(O(26 \times (n + m))\) in the worst case, where \(n\) is the length of `s` and \(m\) is the length of `t`.
- **Space Complexity**: \(O(1)\) for the pointers and temporary replacements, as we are not using any additional data structures that scale with input size.

By following this approach, we can efficiently determine whether `s` can be transformed into a subsequence of `t` with at most one character replacement.
