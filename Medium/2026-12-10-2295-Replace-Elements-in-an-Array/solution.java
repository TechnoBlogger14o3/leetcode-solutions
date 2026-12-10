import java.util.HashMap;

class Solution {
    public int[] arrayChange(int[] nums, int[][] operations) {
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int num : nums) {
            map.put(num, num);
        }
        
        for (int[] operation : operations) {
            int oldValue = operation[0];
            int newValue = operation[1];
            if (map.containsKey(oldValue)) {
                map.put(newValue, newValue);
                map.remove(oldValue);
            }
        }
        
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            result[i] = map.get(nums[i]);
        }
        
        return result;
    }
}