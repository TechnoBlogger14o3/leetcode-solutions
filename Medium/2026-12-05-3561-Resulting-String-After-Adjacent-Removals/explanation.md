# Resulting String After Adjacent Removals (Medium)

**Problem ID:** 3561  
**Date:** 2026-12-05  
**Link:** https://leetcode.com/problems/resulting-string-after-adjacent-removals/

## Approach

To solve the problem of removing adjacent characters from a string based on their consecutive alphabetical order, we can utilize a stack data structure. The main idea is to iterate through the string and use the stack to keep track of characters that are not yet removed. Here's a step-by-step breakdown of the approach:

1. **Initialization**: Create an empty stack to hold characters as we process the string.

2. **Iterate through the string**: For each character in the string:
   - Check if the stack is not empty and if the top character of the stack and the current character are consecutive in the alphabet (considering the circular nature of the alphabet). This can be checked using the condition:
     - `abs(ord(current) - ord(stack[-1])) == 1` or `{'a', 'z'}`.
   - If they are consecutive, pop the top character from the stack (remove the pair).
   - If they are not consecutive, push the current character onto the stack.

3. **Construct the result**: After processing all characters, the stack will contain the resulting characters in order. Convert the stack back to a string.

4. **Return the result**: The final string is obtained by joining the characters in the stack.

### Data Structures:
- **Stack**: This is used to efficiently manage the characters and allows for easy removal of the last added character when a consecutive pair is found.

### Complexity:
- **Time Complexity**: O(n), where n is the length of the string. Each character is processed at most twice (once pushed and possibly once popped).
- **Space Complexity**: O(n) in the worst case, where no characters are removed, and all characters are stored in the stack.

This approach is efficient and straightforward, leveraging the properties of stacks to handle the removal of adjacent characters based on the specified conditions.
