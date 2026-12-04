# First Matching Character From Both Ends (Easy)

**Problem ID:** 3884  
**Date:** 2026-12-04  
**Link:** https://leetcode.com/problems/first-matching-character-from-both-ends/

## Approach

To solve the problem of finding the first matching character from both ends of a string, we can adopt a straightforward approach using a single loop. 

### Problem-Solving Approach:

1. **Understanding the Indexing**:
   - Given a string `s` of length `n`, we need to find the smallest index `i` such that `s[i]` is equal to `s[n - i - 1]`. This means we are comparing characters from the start and the end of the string moving towards the center.

2. **Iterative Comparison**:
   - We can iterate over the string from index `0` to `n//2` (inclusive). This is because, beyond the midpoint, we would be comparing characters that have already been checked (i.e., `s[i]` with `s[n - i - 1]`).

3. **Checking for Matches**:
   - For each index `i`, we check if `s[i]` is equal to `s[n - i - 1]`. If they are equal, we return the index `i` as the result.

4. **Handling No Matches**:
   - If the loop completes without finding any matching indices, we return `-1` to indicate that no such index exists.

### Data Structures:
- We primarily use the string `s` for comparison, and no additional data structures are necessary, as we are only maintaining an index variable.

### Time Complexity:
- The time complexity of this approach is O(n), where `n` is the length of the string. This is efficient given the constraints (1 ≤ n ≤ 100).

### Space Complexity:
- The space complexity is O(1), as we are using a constant amount of extra space regardless of the input size.

In summary, the approach leverages a single pass through half of the string to find the first matching character from both ends, ensuring an efficient and straightforward solution.
