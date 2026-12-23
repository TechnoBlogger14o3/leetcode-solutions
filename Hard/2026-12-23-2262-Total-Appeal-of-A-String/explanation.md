# Total Appeal of A String (Hard)

**Problem ID:** 2262  
**Date:** 2026-12-23  
**Link:** https://leetcode.com/problems/total-appeal-of-a-string/

## Approach

To solve the problem of calculating the total appeal of all substrings of a given string, we can utilize a combinatorial approach that leverages the properties of distinct characters and their contributions to the appeal of substrings.

### Main Idea:
The key insight is to determine how many substrings each character contributes to based on its position in the string. For each character in the string, we can calculate how many substrings it is part of, and how many of those substrings will have that character as a distinct character.

### Approach:
1. **Character Contribution**:
   - For a character at index `i`, we need to find:
     - The distance to the previous occurrence of the same character (let's call it `prev`).
     - The distance to the next occurrence of the same character (let's call it `next`).
   - If `prev` is the index of the last occurrence of the character before `i`, and `next` is the index of the next occurrence after `i`, then:
     - The number of substrings that start before or at `i` and end after or at `i` can be calculated as `(i - prev) * (next - i)`.

2. **Total Appeal Calculation**:
   - For each character, multiply the number of substrings it contributes to by its distinct character appeal (which is always 1 for that character).
   - Sum these contributions for all characters in the string to get the total appeal.

### Data Structures:
- Use an array or a hashmap to store the last seen index of each character for quick lookup.
- Maintain a list to track the next occurrence of each character efficiently.

### Complexity:
- **Time Complexity**: O(n), where n is the length of the string. We traverse the string a constant number of times to calculate contributions.
- **Space Complexity**: O(1) in terms of additional space for the character tracking, as the number of distinct characters (lowercase English letters) is constant.

This approach ensures that we efficiently compute the total appeal without generating all substrings explicitly, thus optimizing both time and space usage.
