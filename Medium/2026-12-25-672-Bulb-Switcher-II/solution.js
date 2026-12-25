var flipLights = function(n, presses) {
    if (presses === 0) return 1;
    if (n === 1) return Math.min(2, presses + 1);
    if (n === 2) return Math.min(3, presses + 1);
    if (n === 3) return Math.min(4, presses + 1);
    return presses % 2 === 0 ? 4 : 8;
};