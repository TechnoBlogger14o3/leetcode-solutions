var canMakeSubsequence = function(s, t) {
    let sLen = s.length, tLen = t.length;
    let j = 0;

    for (let i = 0; i < tLen; i++) {
        if (j < sLen && s[j] === t[i]) {
            j++;
        }
    }

    if (j === sLen) return true;

    for (let i = 0; i < sLen; i++) {
        let originalChar = s[i];
        for (let c = 0; c < 26; c++) {
            let newChar = String.fromCharCode(c + 'a'.charCodeAt(0));
            if (newChar !== originalChar) {
                s = s.slice(0, i) + newChar + s.slice(i + 1);
                j = 0;
                for (let k = 0; k < tLen; k++) {
                    if (j < s.length && s[j] === t[k]) {
                        j++;
                    }
                }
                if (j === s.length) return true;
                s = s.slice(0, i) + originalChar + s.slice(i + 1); // revert change
            }
        }
    }

    return false;
};