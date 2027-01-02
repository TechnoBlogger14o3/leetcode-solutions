# Second Largest Digit in a String (Easy)

**Problem ID:** 1796  
**Date:** 2027-01-02  
**Link:** https://leetcode.com/problems/second-largest-digit-in-a-string/

## Approach

To solve the problem of finding the second largest digit in an alphanumeric string, we can follow a straightforward approach:

### Problem-Solving Approach:

1. **Identify Digits**: We need to extract all the numerical digits from the input string. This can be done by iterating through each character of the string and checking if it is a digit.

2. **Store Unique Digits**: To ensure we only consider unique digits, we can use a set data structure. As we encounter each digit, we add it to the set. This automatically handles duplicates since sets do not allow repeated elements.

3. **Sort and Find the Second Largest**: Once we have all unique digits, we can convert the set to a list and sort it in descending order. The second largest digit will then be the second element in this sorted list (if it exists).

4. **Return the Result**: If the sorted list has fewer than two elements, it means there isn't a second largest digit, and we should return -1. Otherwise, we return the second element from the sorted list.

### Data Structures Used:
- **Set**: To store unique digits efficiently.
- **List**: To sort the unique digits for easy retrieval of the second largest.

### Complexity Analysis:
- **Time Complexity**: The overall time complexity is O(n + k log k), where n is the length of the string (for iterating through it) and k is the number of unique digits (which is at most 10 since digits range from 0 to 9). The sorting step is negligible in this context because k is a constant.
- **Space Complexity**: The space complexity is O(k) for storing the unique digits in the set, which is also at most 10.

This approach is efficient given the constraints and effectively utilizes basic data structures to achieve the desired result.
