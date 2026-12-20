# Sum of Subarray Ranges (Medium)

**Problem ID:** 2104  
**Date:** 2026-12-20  
**Link:** https://leetcode.com/problems/sum-of-subarray-ranges/

## Approach

To solve the problem of calculating the sum of subarray ranges efficiently, we can leverage the concepts of monotonic stacks to determine the contribution of each element in the array as both a maximum and a minimum in various subarrays.

### Approach:

1. **Understanding Contribution**:
   - Each element in the array can act as the maximum or minimum of several subarrays. The goal is to calculate how many times each element contributes as a maximum and how many times it contributes as a minimum across all possible subarrays.

2. **Using Monotonic Stacks**:
   - We can utilize two monotonic stacks to find the next and previous greater/smaller elements for each element in the array:
     - **Next Greater Element (NGE)**: For each element, find the index of the next element that is greater. If there is no such element, it extends to the end of the array.
     - **Previous Greater Element (PGE)**: For each element, find the index of the previous element that is greater. If there is none, it extends to the start of the array.
     - Similarly, compute the Next Smaller Element (NSE) and Previous Smaller Element (PSE).

3. **Calculating Contributions**:
   - For each element `nums[i]`:
     - As a maximum:
       - The number of subarrays where `nums[i]` is the maximum can be calculated using the indices found from PGE and NGE.
       - Contribution as a maximum = `nums[i] * (i - PGE[i]) * (NGE[i] - i)`.
     - As a minimum:
       - The number of subarrays where `nums[i]` is the minimum can be calculated using the indices found from PSE and NSE.
       - Contribution as a minimum = `nums[i] * (i - PSE[i]) * (NSE[i] - i)`.

4. **Final Calculation**:
   - The total sum of subarray ranges can be computed by taking the difference between the total contributions as maximums and the total contributions as minimums:
     \[
     \text{Total Range Sum} = \text{Total Max Contribution} - \text{Total Min Contribution}
     \]

### Data Structures:
- **Arrays** to store indices for NGE, PGE, NSE, and PSE.
- **Stacks** to efficiently compute the next and previous indices in a single pass through the array.

### Complexity:
- The overall time complexity of this approach is O(n), where n is the length of the input array. This is efficient given the constraints, as we only traverse the array a limited number of times (specifically, twice for the monotonic stack operations). The space complexity is also O(n) due to the additional arrays used for storing indices.

This approach ensures that we can compute the desired sum of subarray ranges efficiently without explicitly generating all subarrays, thus adhering to the problem's constraints and requirements.
