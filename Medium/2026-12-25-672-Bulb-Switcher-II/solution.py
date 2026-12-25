class Solution:
    def flipLights(self, n: int, presses: int) -> int:
        if presses == 0:
            return 1
        if n == 1:
            return min(2, presses + 1)
        if n == 2:
            return min(3, presses + 1)
        if n == 3:
            return min(4, presses + 1)
        return 4 if presses > 1 else 3