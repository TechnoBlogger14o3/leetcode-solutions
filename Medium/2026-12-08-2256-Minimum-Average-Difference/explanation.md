# Minimum Average Difference (Medium)

**Problem ID:** 2256  
**Date:** 2026-12-08  
**Link:** https://leetcode.com/problems/minimum-average-difference/

## Approach

To solve the "Minimum Average Difference" problem, we need to compute the average difference for each index in the given array `nums` and identify the index with the minimum average difference. Here's a structured approach to tackle the problem:

### Problem Breakdown
1. **Definitions**:
   - For an index `i`, the average difference is defined as the absolute difference between:
     - The average of the first `i + 1` elements.
     - The average of the last `n - i - 1` elements.
   - The average of 0 elements is considered to be 0.

2. **Calculating Averages**:
   - The average for the first `i + 1` elements can be computed as `sum(nums[0] to nums[i]) / (i + 1)`.
   - The average for the last `n - i - 1` elements can be computed as `sum(nums[i + 1] to nums[n - 1]) / (n - i - 1)` if `n - i - 1 > 0`, otherwise it is 0.

### Approach
1. **Prefix Sum**:
   - Use a prefix sum array to efficiently compute the sum of the first `i + 1` elements. This allows us to get the sum in constant time.
   - The prefix sum at index `i` will store the sum of all elements from index `0` to `i`.

2. **Iterate through the array**:
   - For each index `i`, calculate the average difference using the prefix sum:
     - Calculate the sum of the first `i + 1` elements using the prefix sum.
     - Calculate the sum of the last `n - i - 1` elements using the total sum minus the prefix sum at `i`.
   - Compute the averages and their absolute difference.

3. **Track Minimum**:
   - Maintain a variable to track the minimum average difference found and the corresponding index. If a new minimum is found, update both the minimum and the index.

### Data Structures
- **Array**: For the prefix sum.
- **Variables**: To store the total sum, minimum average difference, and the index of that minimum.

### Complexity
- **Time Complexity**: O(n), where n is the length of the input array. We make a single pass to compute the prefix sums and another pass to compute the average differences.
- **Space Complexity**: O(n) for the prefix sum array. However, if we optimize to use just a single variable for the total sum, we can reduce the space complexity to O(1).

### Conclusion
By leveraging a prefix sum and iterating through the array, we can efficiently compute the average differences and find the index with the minimum average difference. This approach ensures that we stay within the problem's constraints while achieving optimal performance.
