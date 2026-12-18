# Minimum Cost to Divide Array Into Subarrays (Hard)

**Problem ID:** 3500  
**Date:** 2026-12-18  
**Link:** https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/

## Approach

To solve the problem of minimizing the cost to divide an array into subarrays, we can utilize a dynamic programming approach. Here’s a concise breakdown of the solution strategy:

### Main Idea:
The goal is to compute the minimum total cost of dividing the `nums` array into subarrays, where the cost of each subarray is determined by the sum of its elements, the cumulative cost of its elements, and a penalty based on the order of the subarray. We can use dynamic programming to keep track of the minimum costs for dividing the array up to each index.

### Dynamic Programming Approach:
1. **State Definition**: Define a DP array `dp[i]` where `dp[i]` represents the minimum cost to partition the subarray `nums[0..i]`.

2. **Base Case**: Initialize `dp[0]` to the cost of the first element as a single subarray.

3. **Transition**: For each index `i`, compute `dp[i]` by considering all possible previous indices `j` (where `j < i`) to form a new subarray from `nums[j+1]` to `nums[i]`. The cost of this new subarray can be calculated based on:
   - The sum of elements from `nums[j+1]` to `nums[i]`.
   - The cumulative cost from `cost[j+1]` to `cost[i]`.
   - The penalty term, which increases with each new subarray.

   The formula for the cost of the subarray from `j+1` to `i` is:
   \[
   \text{cost} = (\text{sum of nums[j+1..i]} + k \times \text{(number of subarrays)}) \times (\text{sum of cost[j+1..i]})
   \]
   where the number of subarrays is determined by how many subarrays have been formed up to index `j`.

4. **Final Result**: The answer will be found in `dp[n-1]`, where `n` is the length of the `nums` array.

### Data Structures:
- **DP Array**: A one-dimensional array `dp` to store the minimum costs for each index.
- **Prefix Sums**: To efficiently compute the sum of elements in `nums` and `cost`, we can maintain prefix sum arrays for both `nums` and `cost`.

### Complexity:
- **Time Complexity**: The approach has a time complexity of \(O(n^2)\) due to the nested loops for calculating the cost for each possible subarray.
- **Space Complexity**: The space complexity is \(O(n)\) for the DP array and potentially \(O(n)\) for the prefix sums.

This structured approach allows us to systematically explore all possible divisions of the array while ensuring we compute the minimum cost efficiently.
