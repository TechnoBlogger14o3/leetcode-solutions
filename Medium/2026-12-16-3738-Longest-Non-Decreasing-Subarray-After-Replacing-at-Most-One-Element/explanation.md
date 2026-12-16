# Longest Non-Decreasing Subarray After Replacing at Most One Element (Medium)

**Problem ID:** 3738  
**Date:** 2026-12-16  
**Link:** https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/

## Approach

To solve the problem of finding the longest non-decreasing subarray after replacing at most one element, we can use a two-pointer (or sliding window) approach. The main idea is to maintain a window that represents the current non-decreasing subarray and track the number of elements that violate the non-decreasing condition.

### Approach:

1. **Initialization**: Start with two pointers, `left` and `right`, both set to the beginning of the array. Also, maintain a variable `maxLength` to keep track of the maximum length of the valid subarray found.

2. **Iterate through the array**: Use the `right` pointer to expand the window by iterating through the array. For each element at `right`, check if it can be included in the current non-decreasing subarray.

3. **Check Violations**: If the current element `nums[right]` is less than `nums[right - 1]`, it indicates a violation of the non-decreasing condition. This means we have two options:
   - Replace `nums[right]` with `nums[right - 1]` to maintain the non-decreasing property.
   - Replace `nums[right - 1]` with `nums[right]`.

   To handle this, we can maintain a count of violations. If the count exceeds one, it means we need to adjust our `left` pointer to shrink the window until we are back to at most one violation.

4. **Adjusting the Left Pointer**: If a violation occurs and we have already counted one, increment the `left` pointer until the window is valid again (i.e., until we have at most one violation).

5. **Update Maximum Length**: After adjusting the window, calculate the current length of the valid subarray (from `left` to `right`) and update `maxLength` if this length is greater than the previously recorded maximum.

6. **Complexity**: The algorithm runs in O(n) time complexity, where n is the length of the array, as both pointers traverse the array at most once. The space complexity is O(1) since we are using a constant amount of extra space for variables.

### Summary:
The solution effectively uses a sliding window approach to maintain a valid non-decreasing subarray while allowing for one replacement. By tracking violations and adjusting the window accordingly, we can efficiently find the longest valid subarray length.
