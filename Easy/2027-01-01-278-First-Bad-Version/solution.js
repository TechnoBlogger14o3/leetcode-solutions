/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version
 * @return {boolean} 
 * isBadVersion = function(version) {
 *     // implementation is provided by LeetCode
 * };
 */

var solution = function(isBadVersion) {
    return function(n) {
        let left = 1, right = n;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (isBadVersion(mid)) {
                right = mid; // mid could be the first bad version
            } else {
                left = mid + 1; // first bad version must be after mid
            }
        }
        return left; // left is the first bad version
    };
};