var matchSubstring = function(s, sub, mappings) {
    const map = new Map();
    
    for (const [oldChar, newChar] of mappings) {
        if (!map.has(oldChar)) {
            map.set(oldChar, new Set());
        }
        map.get(oldChar).add(newChar);
    }

    const canMatch = (subStr) => {
        for (let i = 0; i < subStr.length; i++) {
            const char = subStr[i];
            if (!map.has(char) && char !== sChar) {
                return false;
            }
        }
        return true;
    };

    for (let i = 0; i <= s.length - sub.length; i++) {
        const sSub = s.slice(i, i + sub.length);
        if (canMatch(sSub)) {
            return true;
        }
    }
    
    return false;
};