# Bulb Switcher (Medium)

**Problem ID:** 319  
**Date:** 2026-12-24  
**Link:** https://leetcode.com/problems/bulb-switcher/

## Approach

To solve the Bulb Switcher problem, we need to analyze the toggling pattern of the bulbs over multiple rounds. 

### Problem Analysis:
1. **Initial State**: All `n` bulbs are initially off.
2. **Toggling Pattern**:
   - In the first round, all bulbs are turned on.
   - In the second round, every second bulb is toggled (turned off).
   - In the third round, every third bulb is toggled, and so on.
   - This continues until the `n`-th round, where only the last bulb is toggled.

### Key Insight:
A bulb's final state (on or off) depends on how many times it has been toggled. A bulb at position `k` is toggled in every round that is a divisor of `k`. Thus, the number of times a bulb is toggled corresponds to the number of divisors of its position.

- A bulb remains **on** if it is toggled an odd number of times. 
- A number has an odd number of divisors if and only if it is a perfect square (because divisors typically come in pairs, except when they are the square root).

### Conclusion:
To determine how many bulbs remain on after `n` rounds, we need to count the perfect squares up to `n`. The largest integer `k` such that `k^2 ≤ n` gives us the count of perfect squares.

### Implementation Steps:
1. Calculate the integer part of the square root of `n`, which can be done using `floor(sqrt(n))`.
2. The result will be the number of bulbs that remain on.

### Complexity:
- **Time Complexity**: O(1) since calculating the square root is a constant time operation.
- **Space Complexity**: O(1) as we are using a fixed amount of space for our calculations.

This approach efficiently determines the number of bulbs that remain on after `n` rounds without simulating each round, making it suitable for large values of `n` (up to 10^9).
