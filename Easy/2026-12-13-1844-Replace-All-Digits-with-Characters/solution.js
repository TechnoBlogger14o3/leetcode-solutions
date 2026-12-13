var replaceDigits = function(s) {
    const shift = (c, x) => String.fromCharCode(c.charCodeAt(0) + x);
    let result = '';

    for (let i = 0; i < s.length; i++) {
        if (i % 2 === 0) {
            result += s[i];
        } else {
            result += shift(s[i - 1], parseInt(s[i]));
        }
    }

    return result;
};