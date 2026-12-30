function kthDistinct(arr, k) {
    const count = {};
    for (const str of arr) {
        count[str] = (count[str] || 0) + 1;
    }
    
    const distinct = [];
    for (const str of arr) {
        if (count[str] === 1) {
            distinct.push(str);
        }
    }
    
    return distinct[k - 1] || "";
}