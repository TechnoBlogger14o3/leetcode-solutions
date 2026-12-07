# Minimum Number of Food Buckets to Feed the Hamsters (Medium)

**Problem ID:** 2086  
**Date:** 2026-12-07  
**Link:** https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/

## Approach

To solve the problem of determining the minimum number of food buckets required to feed all hamsters in the given string, we can follow a systematic approach:

### Approach:

1. **Identify Hamster Positions**: First, traverse the string to identify the positions of all hamsters ('H'). This will help us understand the distribution of hamsters and the gaps ('.') between them.

2. **Handle Edge Cases**: 
   - If there are two hamsters ('H') that are separated by more than one empty space ('.'), it is impossible to feed them both. For example, in the string ".HHH.", the hamster at index 2 cannot be fed if we only place buckets at the empty indices. Hence, we should return -1 in such cases.

3. **Greedy Placement of Buckets**: 
   - For each pair of consecutive hamsters, calculate the number of empty spaces between them. 
   - If there is one empty space, place one bucket in that space. If there are two empty spaces, place one bucket in the middle space. If there are three or more empty spaces, place two buckets at the edges of the gap (one before the first hamster and one after the last hamster in that gap).

4. **Count Buckets**: Maintain a count of the total number of buckets placed as you iterate through the string.

5. **Return Result**: After processing all hamsters, return the total count of buckets needed.

### Data Structures:
- A simple integer counter to keep track of the number of buckets.
- A list or array (if needed) to store positions of hamsters for easier access during calculations.

### Complexity:
- **Time Complexity**: O(n), where n is the length of the string. We perform a single pass to identify hamsters and another pass to calculate bucket placements.
- **Space Complexity**: O(1) if we only use a counter and do not store additional data structures (like lists for hamster positions).

This approach efficiently addresses the problem by leveraging a greedy strategy to minimize the number of food buckets while ensuring all hamsters are fed.
