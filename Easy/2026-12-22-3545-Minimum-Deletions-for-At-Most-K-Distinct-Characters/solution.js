var minDeletions = function(s, k) {
    const freqMap = {};
    for (const char of s) {
        freqMap[char] = (freqMap[char] || 0) + 1;
    }
    
    const frequencies = Object.values(freqMap);
    frequencies.sort((a, b) => b - a);
    
    const toDelete = Math.max(0, frequencies.length - k);
    return frequencies.slice(k).reduce((sum, freq) => sum + freq, 0);
};