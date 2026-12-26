# Toggle Light Bulbs (Easy)

**Problem ID:** 3842  
**Date:** 2026-12-26  
**Link:** https://leetcode.com/problems/toggle-light-bulbs/

## Approach

To solve the "Toggle Light Bulbs" problem, we can utilize a straightforward approach that involves tracking the state of each light bulb using a set data structure. Here's a step-by-step breakdown of the solution:

### Main Idea:
The main idea is to iterate through the `bulbs` array and toggle the state of each corresponding light bulb. We can represent the state of the bulbs using a set, where the presence of a bulb number indicates that the bulb is currently on, and its absence indicates that it is off.

### Approach:
1. **Initialization**: Start with an empty set to keep track of the bulbs that are currently on.
2. **Iteration**: For each bulb number in the `bulbs` array:
   - If the bulb number is present in the set, it means the bulb is currently on; thus, we remove it from the set (toggle it off).
   - If the bulb number is not present in the set, we add it to the set (toggle it on).
3. **Result Compilation**: After processing all the toggles, convert the set to a sorted list to return the final state of the bulbs that are on.

### Data Structures:
- **Set**: This data structure is used to efficiently manage the state of the bulbs, allowing for average O(1) time complexity for both insertions and deletions. 

### Complexity:
- **Time Complexity**: O(n + m log m), where n is the length of the `bulbs` array and m is the number of bulbs that remain on at the end (as we need to sort them). Given the constraints, this is efficient.
- **Space Complexity**: O(m), where m is the number of bulbs that are on, since we store the state of these bulbs in the set.

This approach ensures that we efficiently toggle the bulbs and retrieve the final state in a clear and concise manner.
