# First Bad Version (Easy)

**Problem ID:** 278  
**Date:** 2027-01-01  
**Link:** https://leetcode.com/problems/first-bad-version/

## Approach

To solve the "First Bad Version" problem efficiently, we can utilize a binary search approach. The main idea is to minimize the number of calls to the API `isBadVersion(version)` by systematically narrowing down the range of possible versions.

### Approach:

1. **Initialize Pointers**: Start with two pointers, `left` and `right`, where `left` is set to 1 (the first version) and `right` is set to `n` (the last version).

2. **Binary Search**:
   - While `left` is less than `right`, calculate the midpoint `mid` as `(left + right) / 2`.
   - Call the API `isBadVersion(mid)`:
     - If it returns `true`, this means that `mid` is a bad version, and thus the first bad version must be at `mid` or to the left of it. Therefore, update `right` to `mid`.
     - If it returns `false`, this indicates that `mid` is a good version, so the first bad version must be to the right of `mid`. Update `left` to `mid + 1`.

3. **Termination**: The loop continues until `left` equals `right`, at which point `left` (or `right`) will point to the first bad version.

### Data Structures:
- We primarily use integer variables for the pointers (`left`, `right`, and `mid`), which are sufficient for this problem.

### Complexity:
- **Time Complexity**: O(log n) because each iteration of the binary search cuts the search space in half.
- **Space Complexity**: O(1) as we are using a constant amount of space regardless of the input size.

This approach ensures that we efficiently find the first bad version with the minimum number of API calls, adhering to the constraints provided.
