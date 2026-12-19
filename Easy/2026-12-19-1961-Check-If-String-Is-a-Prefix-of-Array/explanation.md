# Check If String Is a Prefix of Array (Easy)

**Problem ID:** 1961  
**Date:** 2026-12-19  
**Link:** https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/

## Approach

To solve the problem of checking if a string `s` is a prefix of an array of strings `words`, we can adopt a straightforward approach that involves concatenating the strings in `words` until we either match `s` or exceed its length.

### Approach:

1. **Initialization**: Start with an empty string `prefix` that will hold the concatenated result of the strings from `words`.

2. **Iterate through the `words` array**: Loop through each string in the `words` array and concatenate it to `prefix`.

3. **Check for a match**: After each concatenation, check if `prefix` matches `s`. If it does, return `true`.

4. **Length Check**: If at any point the length of `prefix` exceeds the length of `s`, break the loop and return `false`, as it’s impossible for `s` to be a prefix if `prefix` is longer.

5. **Final Check**: If the loop completes and `prefix` is equal to `s`, return `true`. Otherwise, return `false`.

### Data Structures:
- A simple string variable `prefix` is used to build the concatenated result.

### Complexity:
- **Time Complexity**: O(n), where n is the number of strings in `words`. In the worst case, we may concatenate all strings in `words` until we either match `s` or exceed its length.
- **Space Complexity**: O(m), where m is the length of the resulting `prefix` string. However, since we are only using a single string to store the concatenated result, this is manageable within the constraints.

This approach is efficient given the problem constraints and ensures that we check for the prefix condition directly through concatenation and comparison.
