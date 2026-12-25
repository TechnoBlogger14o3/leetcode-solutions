# Bulb Switcher II (Medium)

**Problem ID:** 672  
**Date:** 2026-12-25  
**Link:** https://leetcode.com/problems/bulb-switcher-ii/

## Approach

To solve the "Bulb Switcher II" problem, we need to understand how the four buttons affect the status of the bulbs and how to compute the number of distinct configurations after a specified number of presses.

### Main Idea:
The key insight is that each button can be thought of as a toggle operation on specific subsets of bulbs. The four buttons allow us to manipulate the bulbs in a way that can lead to various combinations of on/off states. Given that we can press any of the four buttons any number of times, the problem can be reduced to counting the distinct configurations of bulb states after a fixed number of presses.

### Approach:
1. **Understanding Button Effects**:
   - **Button 1**: Flips all bulbs. This means all bulbs can be turned off or on.
   - **Button 2**: Flips all even-indexed bulbs.
   - **Button 3**: Flips all odd-indexed bulbs.
   - **Button 4**: Flips bulbs at positions that are 3k + 1 (1, 4, 7, ...).

2. **State Representation**:
   Each bulb can be in one of two states (on or off). Thus, for `n` bulbs, we can represent their states as a binary number of length `n`.

3. **Combinatorial Counting**:
   - The total number of ways to press the buttons is `4^presses`, as for each press, we have four options.
   - However, not all combinations will yield distinct states due to the overlapping effects of the buttons.

4. **Distinct States Calculation**:
   - For `presses = 0`, there is only one configuration (all bulbs on).
   - For `presses >= 1`, the distinct configurations can be computed based on the number of bulbs:
     - If `presses` is odd, we can have all bulbs in any state (on/off), leading to `2^n` configurations.
     - If `presses` is even, we can still achieve `2^n` configurations, but we must account for the fact that the toggling can lead to some configurations being indistinguishable.

5. **Final Count**:
   - For `presses = 0`, return 1 (all bulbs on).
   - For `presses >= 1`, return the minimum of `2^n` and the total number of configurations that can be achieved, considering overlaps from the button effects.

### Data Structures:
- We mainly use integers to count configurations and track the number of bulbs. No complex data structures are required.

### Complexity:
- The time complexity is O(1) since the calculations involve simple arithmetic and power operations, which are constant time for the given constraints (n, presses ≤ 1000).
- The space complexity is also O(1) as we are not using any additional data structures that scale with input size.

By following this approach, we can efficiently determine the number of distinct bulb configurations after a specified number of button presses.
