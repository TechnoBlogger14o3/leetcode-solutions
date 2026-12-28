class Solution:
    def minimumLights(self, lights: List[int]) -> int:
        n = len(lights)
        illuminated = [0] * n
        
        for i in range(n):
            if lights[i] > 0:
                left = max(0, i - lights[i])
                right = min(n - 1, i + lights[i])
                for j in range(left, right + 1):
                    illuminated[j] = 1
        
        additional_bulbs = 0
        i = 0
        
        while i < n:
            if illuminated[i] == 0:
                additional_bulbs += 1
                # Place a bulb at i + 1 if possible
                if i + 1 < n:
                    illuminated[i + 1] = 1
                # Move to the next position that is not illuminated
                i += 3  # Skip the next two positions as they will be illuminated
            else:
                i += 1
        
        return additional_bulbs