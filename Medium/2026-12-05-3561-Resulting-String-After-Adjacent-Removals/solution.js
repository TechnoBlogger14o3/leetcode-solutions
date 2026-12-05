var removeAdjacent = function(s) {
    const stack = [];
    
    for (const char of s) {
        if (stack.length > 0) {
            const lastChar = stack[stack.length - 1];
            if (Math.abs(lastChar.charCodeAt(0) - char.charCodeAt(0)) === 1 || 
                (lastChar === 'a' && char === 'z') || 
                (lastChar === 'z' && char === 'a')) {
                stack.pop();
            } else {
                stack.push(char);
            }
        } else {
            stack.push(char);
        }
    }
    
    return stack.join('');
};