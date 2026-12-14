var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let totalCount = 0;

    // Helper function to count pyramids
    const countPyramidsFromApex = (r, c, h) => {
        let count = 0;
        for (let height = 1; height <= h; height++) {
            let baseWidth = height;
            let startRow = r + height - 1;
            let leftCol = c - (height - 1);
            let rightCol = c + (height - 1);
            if (startRow < m && leftCol >= 0 && rightCol < n) {
                let valid = true;
                for (let i = leftCol; i <= rightCol; i++) {
                    if (grid[startRow][i] === 0) {
                        valid = false;
                        break;
                    }
                }
                if (valid) count++;
            } else {
                break;
            }
        }
        return count;
    };

    // Helper function to count inverse pyramids
    const countInversePyramidsFromApex = (r, c, h) => {
        let count = 0;
        for (let height = 1; height <= h; height++) {
            let baseWidth = height;
            let startRow = r - height + 1;
            let leftCol = c - (height - 1);
            let rightCol = c + (height - 1);
            if (startRow >= 0 && leftCol >= 0 && rightCol < n) {
                let valid = true;
                for (let i = leftCol; i <= rightCol; i++) {
                    if (grid[startRow][i] === 0) {
                        valid = false;
                        break;
                    }
                }
                if (valid) count++;
            } else {
                break;
            }
        }
        return count;
    };

    // Calculate the maximum height of pyramids and inverse pyramids
    const maxHeight = Array.from({ length: m }, () => Array(n).fill(0));
    for (let j = 0; j < n; j++) {
        for (let i = m - 1; i >= 0; i--) {
            if (grid[i][j] === 1) {
                maxHeight[i][j] = (i === m - 1 ? 1 : maxHeight[i + 1][j] + 1);
            }
        }
    }

    // Count pyramids
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                totalCount += countPyramidsFromApex(i, j, maxHeight[i][j]);
            }
        }
    }

    // Count inverse pyramids
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) {
                totalCount += countInversePyramidsFromApex(i, j, maxHeight[i][j]);
            }
        }
    }

    return totalCount;
};