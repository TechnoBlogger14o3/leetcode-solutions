var findCenter = function(edges) {
    const count = {};
    for (const [u, v] of edges) {
        count[u] = (count[u] || 0) + 1;
        count[v] = (count[v] || 0) + 1;
    }
    for (const node in count) {
        if (count[node] === edges.length) {
            return Number(node);
        }
    }
};