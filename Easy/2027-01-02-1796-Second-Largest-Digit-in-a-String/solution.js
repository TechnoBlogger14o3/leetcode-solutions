var secondHighest = function(s) {
    let digits = new Set();
    
    for (let char of s) {
        if (char >= '0' && char <= '9') {
            digits.add(Number(char));
        }
    }
    
    if (digits.size < 2) return -1;
    
    let sortedDigits = Array.from(digits).sort((a, b) => b - a);
    return sortedDigits[1];
};