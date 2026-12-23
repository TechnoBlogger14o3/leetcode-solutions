var appealSum = function(s) {
    let totalAppeal = 0;
    let lastSeen = new Array(26).fill(-1);
    const n = s.length;

    for (let i = 0; i < n; i++) {
        const charIndex = s.charCodeAt(i) - 'a'.charCodeAt(0);
        totalAppeal += (i - lastSeen[charIndex]) * (n - i);
        lastSeen[charIndex] = i;
    }

    return totalAppeal;
};