class Solution:
    def toggleBulbs(self, bulbs: List[int]) -> List[int]:
        state = [False] * 101
        for bulb in bulbs:
            state[bulb] = not state[bulb]
        return sorted(i for i in range(1, 101) if state[i])