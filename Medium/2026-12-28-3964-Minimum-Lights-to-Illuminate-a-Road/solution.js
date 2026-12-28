var minimumLights = function(lights) {
    const n = lights.length;
    let additionalBulbs = 0;
    let i = 0;

    while (i < n) {
        let reach = i + 1; // The farthest position we can reach with the current bulb
        let found = false;

        // Check for existing bulbs that can cover the current position
        for (let j = Math.min(n - 1, i + 2); j >= Math.max(0, i - 1); j--) {
            if (lights[j] > 0) {
                reach = j + lights[j];
                found = true;
                break;
            }
        }

        // If no bulb can cover the current position, we need to place a new bulb
        if (!found) {
            additionalBulbs++;
            reach = i + 2; // Place a bulb at i + 1, which covers i and i + 1
        }

        // Move to the next position that is not covered
        i = reach;
    }

    return additionalBulbs;
};