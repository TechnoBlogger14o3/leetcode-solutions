var minimumBuckets = function(hamsters) {
    let n = hamsters.length;
    let buckets = 0;
    let i = 0;

    while (i < n) {
        if (hamsters[i] === 'H') {
            if (i > 0 && hamsters[i - 1] === 'B') {
                // If there's already a bucket to the left
                i++;
                continue;
            }
            if (i < n - 1 && hamsters[i + 1] === '.') {
                // Place a bucket to the right
                buckets++;
                hamsters = hamsters.slice(0, i + 1) + 'B' + hamsters.slice(i + 2);
            } else if (i > 0 && hamsters[i - 1] === '.') {
                // Place a bucket to the left
                buckets++;
                hamsters = hamsters.slice(0, i - 1) + 'B' + hamsters.slice(i);
            } else {
                // Impossible to feed this hamster
                return -1;
            }
        }
        i++;
    }

    return buckets;
};