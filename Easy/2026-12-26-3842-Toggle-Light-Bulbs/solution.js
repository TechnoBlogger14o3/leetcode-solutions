var toggleBulbs = function(bulbs) {
    const onBulbs = new Set();
    
    for (const bulb of bulbs) {
        if (onBulbs.has(bulb)) {
            onBulbs.delete(bulb);
        } else {
            onBulbs.add(bulb);
        }
    }
    
    return Array.from(onBulbs).sort((a, b) => a - b);
};