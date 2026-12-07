class Solution {
    public int minimumBuckets(String hamsters) {
        int n = hamsters.length();
        char[] arr = hamsters.toCharArray();
        int buckets = 0;

        for (int i = 0; i < n; i++) {
            if (arr[i] == 'H') {
                if (i > 0 && arr[i - 1] == 'B') {
                    continue; // Already fed by a bucket on the left
                } else if (i < n - 1 && arr[i + 1] == 'B') {
                    continue; // Already fed by a bucket on the right
                } else if (i < n - 1 && arr[i + 1] == '.') {
                    arr[i + 1] = 'B'; // Place a bucket to the right
                    buckets++;
                } else if (i > 0 && arr[i - 1] == '.') {
                    arr[i - 1] = 'B'; // Place a bucket to the left
                    buckets++;
                } else {
                    return -1; // Impossible to feed this hamster
                }
            }
        }
        return buckets;
    }
}