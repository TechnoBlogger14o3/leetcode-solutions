# Replace Elements in an Array (Medium)

**Problem ID:** 2295  
**Date:** 2026-12-10  
**Link:** https://leetcode.com/problems/replace-elements-in-an-array/

## Approach

To solve the problem of replacing elements in an array based on a series of operations, we can adopt a straightforward approach using a dictionary (or hashmap) to track the current values of the elements in the array.

### Approach:

1. **Initialization**: 
   - Create a dictionary (`current_values`) to map each number in the `nums` array to itself initially. This will allow us to quickly find the current value of any number as we process the operations.

2. **Processing Operations**:
   - Iterate through each operation in the `operations` list. Each operation consists of two elements: `operations[i][0]` (the number to be replaced) and `operations[i][1]` (the new number).
   - For each operation:
     - Find the current value of `operations[i][0]` using the `current_values` dictionary.
     - Update the dictionary to replace this current value with `operations[i][1]`.
     - Also, ensure that the new value `operations[i][1]` is mapped to itself in the dictionary, so that if it is used in a subsequent operation, we can retrieve it correctly.

3. **Constructing the Result**:
   - After processing all operations, construct the final result array by mapping each original number in `nums` to its current value using the `current_values` dictionary.

### Data Structures:
- **Dictionary**: Used to maintain the mapping of current values for efficient lookups and updates.

### Complexity:
- **Time Complexity**: O(n + m), where n is the length of `nums` and m is the number of operations. The initial mapping takes O(n), and each operation takes O(1) for updates, leading to O(m) for all operations.
- **Space Complexity**: O(n), for storing the mapping of current values in the dictionary.

This approach is efficient and straightforward, leveraging the properties of a dictionary for quick lookups and updates, ensuring that we can handle the maximum constraints smoothly.
