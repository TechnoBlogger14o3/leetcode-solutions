# Check if an Original String Exists Given Two Encoded Strings (Hard)

**Problem ID:** 2060  
**Date:** 2026-12-21  
**Link:** https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/

## Approach

To solve the problem of determining whether an original string exists that could be encoded as both given encoded strings \( s1 \) and \( s2 \), we can follow a structured approach:

### Main Idea
The core idea is to analyze the structure of both encoded strings, focusing on the segments of letters and their corresponding lengths. We need to ensure that both strings can be derived from the same original string by splitting it into segments and potentially replacing some segments with their lengths.

### Steps
1. **Parsing the Encoded Strings**: We will parse both \( s1 \) and \( s2 \) into segments of letters and numbers. A segment can either be a sequence of letters or a numeric string (representing the length of a segment).

2. **Character Matching**: As we parse, we will maintain two lists: one for the letter segments and one for the length segments. The letter segments must match in order and count between the two strings, while the numeric segments must be compatible in terms of the lengths they represent.

3. **Length Compatibility**: For each segment in the parsed lists, we need to ensure that:
   - The letters at corresponding positions in both lists are either the same or can be matched (e.g., a letter segment in one string could be represented by a length in the other).
   - The numeric segments must be able to account for the lengths of the letter segments they correspond to.

4. **Backtracking**: Since the encoded strings can have multiple valid interpretations (due to arbitrary splitting), we may need to implement a backtracking approach to explore different ways to match segments.

### Data Structures
- **Lists**: Two lists to hold the parsed segments of letters and lengths for \( s1 \) and \( s2 \).
- **Two Pointers**: To traverse through the segments of both lists, allowing for comparisons and checks for compatibility.

### Complexity
- **Time Complexity**: The parsing of both strings will take \( O(n + m) \), where \( n \) and \( m \) are the lengths of \( s1 \) and \( s2 \) respectively. The subsequent matching process will also be linear with respect to the number of segments, leading to an overall complexity of \( O(n + m) \).
- **Space Complexity**: The space used for storing the segments will be \( O(n + m) \) in the worst case, where all characters are letters.

### Conclusion
By methodically parsing the encoded strings into their respective segments and ensuring compatibility through character matching and length validation, we can determine if an original string exists that could produce both encoded strings. This structured approach leverages parsing, comparison, and potentially backtracking to explore valid configurations.
