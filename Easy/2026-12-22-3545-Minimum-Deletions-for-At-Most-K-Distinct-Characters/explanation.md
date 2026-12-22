# Minimum Deletions for At Most K Distinct Characters (Easy)

**Problem ID:** 3545  
**Date:** 2026-12-22  
**Link:** https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/

## Approach

To solve the problem of finding the minimum deletions required to ensure that a string has at most \( k \) distinct characters, we can use a systematic approach that leverages character frequency counting and sorting.

### Approach:

1. **Count Character Frequencies**: First, we need to determine how many times each character appears in the string. This can be efficiently done using a dictionary or a frequency array since the input is constrained to lowercase English letters.

2. **Identify Distinct Characters**: Once we have the frequency of each character, we can identify the total number of distinct characters in the string.

3. **Check Against \( k \)**: 
   - If the number of distinct characters is less than or equal to \( k \), no deletions are needed, and we can return 0.
   - If the number of distinct characters exceeds \( k \), we need to delete characters.

4. **Calculate Minimum Deletions**: 
   - To minimize deletions, we should aim to keep the characters with the highest frequencies. This means we need to sort the frequencies of the characters in descending order.
   - We will then calculate the number of deletions required by removing characters starting from the least frequent until we are left with \( k \) distinct characters. The deletions will be the sum of the frequencies of the characters we choose to remove.

### Data Structures:
- A dictionary or array to store character frequencies.
- A list to hold the frequencies for sorting.

### Complexity:
- The time complexity of this approach is \( O(n + m \log m) \), where \( n \) is the length of the string (for counting frequencies) and \( m \) is the number of distinct characters (for sorting frequencies). Given the constraints (maximum 16 distinct characters), this is efficient.
- The space complexity is \( O(m) \) for storing the frequencies.

This method ensures that we efficiently determine the minimum number of deletions required to meet the criteria of having at most \( k \) distinct characters.
