# Replace All Digits with Characters (Easy)

**Problem ID:** 1844  
**Date:** 2026-12-13  
**Link:** https://leetcode.com/problems/replace-all-digits-with-characters/

## Approach

To solve the problem of replacing all digits with characters based on the given shift operation, we can follow a straightforward approach:

### Approach:

1. **Understanding the Input Structure**: The input string `s` consists of lowercase letters at even indices and digits at odd indices. Our goal is to replace each digit at an odd index `i` with the result of the `shift` operation, which takes the character at index `i-1` (the preceding letter) and the digit at index `i`.

2. **Defining the Shift Function**: The `shift(c, x)` function can be defined as taking a character `c` and an integer `x`, and returning the character that is `x` positions after `c` in the alphabet. This can be computed using the ASCII values of characters.

3. **Iterating Through the String**: We will iterate through the string using a loop. For each odd index `i` (starting from 1), we will:
   - Retrieve the character at the previous even index `i-1`.
   - Convert the digit at index `i` to an integer to determine how many positions to shift.
   - Apply the `shift` function to get the new character.
   - Replace the digit in the string with the new character.

4. **Building the Result**: Since strings in Python are immutable, we can use a list to build the result efficiently. After processing all characters, we can join the list back into a string.

5. **Complexity**: The time complexity of this approach is O(n), where n is the length of the string, as we traverse the string once. The space complexity is also O(n) due to the list used to construct the output string.

### Summary:
- We utilize a loop to iterate through the string, applying the `shift` function at each odd index.
- The result is constructed in a list for efficiency and then converted back to a string.
- The overall complexity is linear, making this approach efficient for the given constraints.
