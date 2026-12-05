class Solution:
    def removeAdjacent(self, s: str) -> str:
        stack = []
        
        for char in s:
            if stack and (abs(ord(stack[-1]) - ord(char)) == 1 or (stack[-1], char) in [('a', 'z'), ('z', 'a')]):
                stack.pop()
            else:
                stack.append(char)
        
        return ''.join(stack)