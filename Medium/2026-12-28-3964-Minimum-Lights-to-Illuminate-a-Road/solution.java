class Solution {
    public int minimumLights(String lights) {
        int n = lights.length();
        boolean[] illuminated = new boolean[n];

        // Illuminate positions based on existing bulbs
        for (int i = 0; i < n; i++) {
            if (lights.charAt(i) != '0') {
                int range = lights.charAt(i) - '0';
                for (int j = Math.max(0, i - range); j <= Math.min(n - 1, i + range); j++) {
                    illuminated[j] = true;
                }
            }
        }

        int additionalBulbs = 0;
        int i = 0;

        while (i < n) {
            if (illuminated[i]) {
                i++;
                continue;
            }

            // We need to place a bulb
            additionalBulbs++;
            // Try to place it at the farthest position that can cover this position
            int positionToPlace = Math.min(n - 1, i + 1);
            while (positionToPlace >= 0 && (positionToPlace < n && !illuminated[positionToPlace])) {
                positionToPlace--;
            }
            // Place the bulb at positionToPlace + 1
            if (positionToPlace + 1 < n) {
                int range = 1; // Each additional bulb illuminates range of 1
                for (int j = Math.max(0, positionToPlace + 1 - range); j <= Math.min(n - 1, positionToPlace + 1 + range); j++) {
                    illuminated[j] = true;
                }
            }
            i++;
        }

        return additionalBulbs;
    }
}