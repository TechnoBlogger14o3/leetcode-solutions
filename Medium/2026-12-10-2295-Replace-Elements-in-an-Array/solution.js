var arrayChange = function(nums, operations) {
    const numMap = new Map();
    for (let num of nums) {
        numMap.set(num, num);
    }
    
    for (let [oldVal, newVal] of operations) {
        if (numMap.has(oldVal)) {
            numMap.set(newVal, numMap.get(oldVal));
            numMap.delete(oldVal);
        }
    }
    
    return Array.from(numMap.values());
};