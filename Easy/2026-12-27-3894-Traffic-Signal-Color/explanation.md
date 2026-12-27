# Traffic Signal Color (Easy)

**Problem ID:** 3894  
**Date:** 2026-12-27  
**Link:** https://leetcode.com/problems/traffic-signal-color/

## Approach

To solve the "Traffic Signal Color" problem, we can use a straightforward conditional checking approach. The main idea is to evaluate the given integer `timer` against specific conditions that determine the state of the traffic signal. 

### Approach:
1. **Input Evaluation**: We will check the value of `timer` using a series of conditional statements:
   - If `timer` is exactly `0`, return "Green".
   - If `timer` is exactly `30`, return "Orange".
   - If `timer` is within the range of `31` to `90` (inclusive), return "Red".
   - If `timer` does not meet any of the above conditions (i.e., it is less than `0`, greater than `90`, or any other value), return "Invalid".

2. **Control Flow**: The use of `if-elif-else` statements allows us to efficiently determine the correct output based on the value of `timer`. This ensures that we only check the necessary conditions without unnecessary computations.

### Data Structures:
This problem does not require any complex data structures. We are simply using basic conditional statements to derive the output based on the integer input.

### Complexity:
- **Time Complexity**: O(1) - The solution involves a constant number of conditional checks, regardless of the input value.
- **Space Complexity**: O(1) - No additional space is used that scales with input size; we only use a fixed amount of space for variables.

This approach is efficient and straightforward, making it suitable for the problem's constraints and requirements.
