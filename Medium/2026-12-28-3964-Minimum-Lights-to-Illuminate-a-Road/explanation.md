# Minimum Lights to Illuminate a Road (Medium)

**Problem ID:** 3964  
**Date:** 2026-12-28  
**Link:** https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/

## Approach

To solve the problem of determining the minimum number of additional bulbs required to illuminate the entire road, we can adopt a greedy approach. Here’s a structured breakdown of the approach:

### Main Idea:
The goal is to ensure that every position on the road is illuminated either by existing bulbs or by strategically placing additional bulbs. The key is to cover as many unlit positions as possible with the least number of additional bulbs.

### Steps:
1. **Identify Illuminated Ranges**: For each position `i` in the `lights` array:
   - If `lights[i] = v`, the bulb at position `i` illuminates the range from `max(0, i - v)` to `min(n - 1, i + v)`.
   - Maintain a boolean array (or just track the ranges) to mark which positions are already illuminated.

2. **Iterate Through the Road**: Start from the beginning of the road and check each position:
   - If a position is already illuminated, move to the next position.
   - If a position is not illuminated, determine the farthest position where you can place an additional bulb to cover the maximum number of subsequent positions.

3. **Greedy Placement**: When you encounter an unlit position:
   - Look for the rightmost position where you can place a new bulb that will cover the current unlit position and the subsequent positions.
   - Place the bulb there and mark the newly illuminated positions.

4. **Count Additional Bulbs**: Keep a counter for each additional bulb placed and continue until all positions are illuminated.

### Data Structures:
- A simple array or list to keep track of illuminated positions can be used, but given the constraints, you can also manage the illumination status with just index tracking.
- A counter to keep track of the number of additional bulbs installed.

### Complexity:
- **Time Complexity**: O(n) - We traverse the `lights` array once, and for each unlit position, we may perform a constant amount of work to determine where to place the next bulb.
- **Space Complexity**: O(1) - We can manage the state of illumination without requiring additional space proportional to `n`, aside from a few variables for counting and tracking indices.

By following this approach, we ensure that we efficiently illuminate the road while minimizing the number of additional bulbs needed.
