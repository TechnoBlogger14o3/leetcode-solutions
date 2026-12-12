# Maximum Product of Three Elements After One Replacement (Medium)

**Problem ID:** 3732  
**Date:** 2026-12-12  
**Link:** https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/

## Approach

To solve the problem of finding the maximum product of three elements in an array after replacing one element, we can follow a systematic approach:

### Problem Breakdown
1. **Understanding Replacement Impact**: Replacing an element can dramatically change the product, especially if we replace a negative number with a large positive number or a zero with a negative number.

2. **Key Observations**:
   - The product of three numbers can be maximized by either:
     - Taking the three largest numbers.
     - Taking two smallest (most negative) numbers and the largest positive number (to leverage the negative product becoming positive).
   - The replacement can be strategically used to either boost the product of a combination of three numbers or to mitigate the negative impact of a number.

### Approach
1. **Identify Key Candidates**:
   - Sort the array to easily access the largest and smallest elements.
   - Identify the three largest numbers: `max1`, `max2`, `max3`.
   - Identify the two smallest numbers: `min1`, `min2`.

2. **Calculate Potential Maximum Products**:
   - Calculate the product of the three largest elements: `max1 * max2 * max3`.
   - Calculate the product of the two smallest elements and the largest element: `min1 * min2 * max1`.
   - Consider replacing one of the three largest with the maximum possible value (100,000) and calculate the new products:
     - Replace `max1`, `max2`, or `max3` with 100,000 and compute the resulting products:
       - `100000 * max2 * max3`
       - `max1 * 100000 * max3`
       - `max1 * max2 * 100000`

3. **Consider Edge Cases**:
   - If the array contains zeros, replacing a zero with a large number may be beneficial.
   - If all numbers are negative, replacing the least negative number with a large positive number can yield a high product.

4. **Compute the Maximum**:
   - Compare all computed products and return the maximum value.

### Data Structures
- A simple array is used for input, and sorting is performed to facilitate easy access to the required elements. An O(n log n) complexity is incurred due to sorting.

### Complexity
- **Time Complexity**: O(n log n) due to sorting the array.
- **Space Complexity**: O(1) if we sort in place, or O(n) if we create a copy for sorting.

This approach ensures that we efficiently evaluate all potential maximum products after a single replacement, leading to the optimal solution.
