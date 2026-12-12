var maximumProduct = function(nums) {
    const n = nums.length;
    nums.sort((a, b) => a - b);
    
    const max1 = nums[n - 1];
    const max2 = nums[n - 2];
    const max3 = nums[n - 3];
    
    const min1 = nums[0];
    const min2 = nums[1];
    
    const product1 = max1 * max2 * max3;
    const product2 = max1 * min1 * min2;
    
    return Math.max(product1, product2);
};