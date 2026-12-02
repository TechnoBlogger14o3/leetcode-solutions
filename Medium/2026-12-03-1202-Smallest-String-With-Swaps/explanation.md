# Smallest String With Swaps (Medium)

**Problem ID:** 1202  
**Date:** 2026-12-03  
**Link:** https://leetcode.com/problems/smallest-string-with-swaps/

## Approach

To solve the problem of finding the lexicographically smallest string after performing a series of swaps defined by pairs of indices, we can utilize the Union-Find (Disjoint Set Union) data structure to efficiently group indices that can be swapped.

### Approach:

1. **Union-Find Structure**: 
   - We will use the Union-Find data structure to group indices of the string that can be swapped. Each pair in the `pairs` array indicates that the characters at those indices can be swapped, meaning they belong to the same connected component.

2. **Building Components**:
   - For each pair `(a, b)` in `pairs`, we will perform a union operation to connect the indices `a` and `b`. After processing all pairs, indices that are connected will belong to the same component.

3. **Gathering Characters**:
   - Once we have established the connected components, we will create a mapping from each component to the characters in the string that correspond to those indices. This can be done by iterating through the string and using the union-find structure to determine the root of each index.

4. **Sorting and Replacing**:
   - For each connected component, we will collect the characters, sort them, and then replace the characters in the original string with the sorted characters. This ensures that the characters that can be swapped are arranged in lexicographical order.

5. **Constructing the Result**:
   - Finally, we will construct the resulting string by placing the sorted characters back into their respective positions as determined by the indices in the connected components.

### Data Structures:
- **Union-Find**: To manage the connected components efficiently.
- **List/Array**: To gather characters for each component and to build the final string.

### Complexity:
- **Time Complexity**: The overall time complexity is O(N log N), where N is the length of the string. The union-find operations are nearly constant time (amortized), and sorting the characters in each component takes O(K log K) where K is the size of the component.
- **Space Complexity**: O(N) for storing the union-find structure and the components.

By following this approach, we can efficiently determine the smallest possible string that can be formed through the allowed swaps.
