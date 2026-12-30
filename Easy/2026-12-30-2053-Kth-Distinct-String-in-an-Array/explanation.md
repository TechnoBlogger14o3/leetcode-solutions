# Kth Distinct String in an Array (Easy)

**Problem ID:** 2053  
**Date:** 2026-12-30  
**Link:** https://leetcode.com/problems/kth-distinct-string-in-an-array/

## Approach

To solve the problem of finding the k-th distinct string in an array, we can follow a systematic approach using a hash map (or dictionary) to track the frequency of each string in the input array. Here’s a concise breakdown of the approach:

### Main Idea:
1. **Count Frequencies**: First, we need to determine how many times each string appears in the array. This will help us identify which strings are distinct (i.e., those that appear exactly once).
2. **Collect Distinct Strings**: As we traverse the array, we can maintain a list of distinct strings based on their order of appearance.
3. **Return the k-th Distinct String**: Finally, we check if there are at least k distinct strings. If so, we return the k-th one; otherwise, we return an empty string.

### Steps:
1. **Initialize a Hash Map**: Use a hash map to count the occurrences of each string in the array.
2. **Traverse the Array**: For each string in the array, update its count in the hash map.
3. **Filter Distinct Strings**: Create a list to store strings that have a count of 1 (distinct strings) while maintaining their order from the original array.
4. **Check k-th Distinct**: If the list of distinct strings has at least k elements, return the (k-1)-th element (0-based index). If not, return an empty string.

### Data Structures:
- **Hash Map**: To store the frequency of each string, which allows for O(1) average time complexity for insert and lookup operations.
- **List/Array**: To maintain the order of distinct strings.

### Complexity:
- **Time Complexity**: O(n), where n is the length of the input array. We make a single pass to count frequencies and another pass to collect distinct strings.
- **Space Complexity**: O(m), where m is the number of distinct strings. In the worst case, this could be O(n) if all strings are distinct.

By following this approach, we efficiently identify and return the k-th distinct string from the array while adhering to the problem's constraints.
