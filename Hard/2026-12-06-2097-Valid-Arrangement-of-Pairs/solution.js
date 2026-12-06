var validArrangement = function(pairs) {
    const graph = new Map();
    const inDegree = new Map();
    const outDegree = new Map();
    
    for (const [start, end] of pairs) {
        graph.set(start, (graph.get(start) || []).concat(end));
        outDegree.set(start, (outDegree.get(start) || 0) + 1);
        inDegree.set(end, (inDegree.get(end) || 0) + 1);
    }
    
    let startNode = pairs[0][0];
    for (const [start, end] of pairs) {
        if ((outDegree.get(start) || 0) > (inDegree.get(start) || 0)) {
            startNode = start;
            break;
        }
    }
    
    const result = [];
    const dfs = (node) => {
        while (graph.has(node) && graph.get(node).length) {
            const nextNode = graph.get(node).pop();
            dfs(nextNode);
        }
        result.push(node);
    };
    
    dfs(startNode);
    return result.reverse().map((node, index) => {
        if (index === result.length - 1) return [result[index], result[index]];
        return [result[index], result[index + 1]];
    }).slice(0, -1);
};