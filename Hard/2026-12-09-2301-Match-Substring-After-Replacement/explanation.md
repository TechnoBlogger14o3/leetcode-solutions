# Match Substring After Replacement (Hard)

**Problem ID:** 2301  
**Date:** 2026-12-09  
**Link:** https://leetcode.com/problems/match-substring-after-replacement/

## Approach

To solve the problem of determining if the string `sub` can be transformed into a substring of `s` using the provided character mappings, we can follow a systematic approach:

### Main Idea:
The core idea is to check for each possible substring of `s` (of the same length as `sub`) if it can match `sub` after applying the allowed character replacements. This involves constructing a mapping of characters in `sub` to their possible replacements and checking if any of these replacements can yield a match with the substring from `s`.

### Approach:
1. **Mapping Creation**: 
   - Create a dictionary to store the character mappings. For each entry in `mappings`, map the `old` character to a set of possible `new` characters. This allows for quick look-up of valid replacements.

2. **Sliding Window**:
   - Use a sliding window technique to iterate through all substrings of `s` that have the same length as `sub`. For each substring, check if it can be transformed to match `sub`.

3. **Character Matching**:
   - For each character in `sub`, check if it matches the corresponding character in the current substring of `s`. If they are the same, continue. If they are different, check if the character from `s` is in the set of possible replacements for the character in `sub`. If not, this substring cannot match `sub` under the given mappings.

4. **Early Termination**:
   - If a matching substring is found during the iteration, return `true` immediately. If no such substring is found after checking all possibilities, return `false`.

### Data Structures:
- A dictionary (or hashmap) to store the mappings from characters in `sub` to their possible replacements, allowing for efficient look-up.
- A sliding window approach to extract substrings from `s` for comparison.

### Complexity:
- **Time Complexity**: O(n * m), where `n` is the length of `s` and `m` is the length of `sub`. In the worst case, we check each character in `sub` for each substring of `s`.
- **Space Complexity**: O(k), where `k` is the number of unique characters in `sub` that have mappings. This is required to store the mapping dictionary.

This approach efficiently checks for the possibility of transforming `sub` into a substring of `s` while leveraging the mappings provided, ensuring that we adhere to the constraints of the problem.
