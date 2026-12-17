# Longest Arithmetic Sequence After Changing At Most One Element (Medium)

**Problem ID:** 3872  
**Date:** 2026-12-17  
**Link:** https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/

## Approach

To solve the problem of finding the longest arithmetic sequence after changing at most one element in the given integer array, we can adopt a systematic approach that leverages the properties of arithmetic sequences.

### Main Idea:
The core idea is to analyze the differences between consecutive elements in the array and identify potential candidates for modification to maximize the length of an arithmetic subarray. By iterating through the array and considering each pair of adjacent elements, we can determine the common difference and check how it can be extended by modifying one element.

### Steps:
1. **Calculate Differences**: First, compute the differences between consecutive elements in the array. This will help us identify the current arithmetic sequences and their lengths.

2. **Track Lengths**: Use a data structure (like a dictionary) to keep track of the lengths of arithmetic sequences for each possible difference. The key will be the difference, and the value will be the length of the longest sequence found for that difference.

3. **Iterate Through Pairs**: Loop through the array and for each pair of consecutive elements, calculate the difference. For each difference, check how long the arithmetic sequence can be if we were to change one element.
   - If the current difference matches the previous difference, increment the length of the sequence.
   - If the current difference differs, then consider the possibility of changing one of the elements to match the previous difference, which allows us to continue the sequence.

4. **Consider Modifications**: When a difference changes, we can also consider the possibility of changing the current element to extend the previous sequence or changing the previous element to match the current one. This will require careful tracking of the lengths of sequences for each difference.

5. **Return Maximum Length**: After processing all pairs, the maximum length recorded in the data structure will represent the longest arithmetic subarray possible with at most one modification.

### Data Structures:
- A dictionary (or hashmap) to store the lengths of arithmetic sequences based on their differences.
- Variables to keep track of the current maximum length found.

### Complexity:
- **Time Complexity**: O(n), where n is the length of the input array. This is because we are iterating through the array a constant number of times.
- **Space Complexity**: O(n) in the worst case for storing the lengths of sequences for different differences, although in practice it may be much smaller due to the limited range of differences.

By following this approach, we can efficiently determine the maximum length of an arithmetic subarray after modifying at most one element in the input array.
