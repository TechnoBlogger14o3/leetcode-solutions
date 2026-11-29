class UnionFind {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(1);
    }

    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }

    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);
        if (rootX !== rootY) {
            if (this.rank[rootX] > this.rank[rootY]) {
                this.parent[rootY] = rootX;
            } else if (this.rank[rootX] < this.rank[rootY]) {
                this.parent[rootX] = rootY;
            } else {
                this.parent[rootY] = rootX;
                this.rank[rootX]++;
            }
        }
    }
}

var friendRequests = function(n, restrictions, requests) {
    const uf = new UnionFind(n);
    const result = Array(requests.length).fill(false);
    
    const restrictedSet = new Set();
    for (const [x, y] of restrictions) {
        restrictedSet.add(`${x},${y}`);
        restrictedSet.add(`${y},${x}`);
    }

    for (let i = 0; i < requests.length; i++) {
        const [u, v] = requests[i];
        const canBeFriends = !isRestricted(uf, u, v, restrictedSet);
        result[i] = canBeFriends;
        if (canBeFriends) {
            uf.union(u, v);
        }
    }

    return result;
};

function isRestricted(uf, u, v, restrictedSet) {
    const rootU = uf.find(u);
    const rootV = uf.find(v);
    
    for (let i = 0; i < uf.parent.length; i++) {
        if (uf.find(i) === rootU && restrictedSet.has(`${i},${v}`)) {
            return true;
        }
        if (uf.find(i) === rootV && restrictedSet.has(`${u},${i}`)) {
            return true;
        }
    }
    return false;
}