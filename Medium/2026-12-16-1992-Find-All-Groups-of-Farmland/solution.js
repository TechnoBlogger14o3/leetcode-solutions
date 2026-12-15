var findFarmland = function(land) {
    const groups = [];
    const m = land.length;
    const n = land[0].length;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (land[i][j] === 1) {
                let r1 = i, c1 = j;
                let r2 = i, c2 = j;

                // Expand downwards
                while (r2 + 1 < m && land[r2 + 1][j] === 1) {
                    r2++;
                }

                // Expand rightwards
                while (c2 + 1 < n && land[i][c2 + 1] === 1) {
                    c2++;
                }

                // Mark the group as visited
                for (let r = r1; r <= r2; r++) {
                    for (let c = c1; c <= c2; c++) {
                        land[r][c] = 0; // Mark as visited
                    }
                }

                groups.push([r1, c1, r2, c2]);
            }
        }
    }

    return groups;
};