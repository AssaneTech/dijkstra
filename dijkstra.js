function dijkstra(graph, start) {
  const distances = {}; // store shortest distances
  const visited = new Set();
  const pq = new Map(); // priority queue simulation

  // Initialize distances
  for (let vertex in graph) {
    distances[vertex] = vertex === start ? 0 : Infinity;
    pq.set(vertex, distances[vertex]);
  }

  while (pq.size > 0) {
    // Get vertex with smallest distance
    let currentVertex = [...pq.entries()].reduce((a, b) => a[1] < b[1] ? a : b)[0];
    pq.delete(currentVertex);
    visited.add(currentVertex);

    // Update distances for neighbors
    for (let neighbor in graph[currentVertex]) {
      if (!visited.has(neighbor)) {
        let newDist = distances[currentVertex] + graph[currentVertex][neighbor];
        if (newDist < distances[neighbor]) {
          distances[neighbor] = newDist;
          pq.set(neighbor, newDist);
        }
      }
    }
  }

  return distances;
}

// Example usage
const graph = {
  'A': { 'B': 4, 'C': 2 },
  'B': { 'A': 4, 'C': 5, 'D': 10 },
  'C': { 'A': 2, 'B': 5, 'D': 3 },
  'D': { 'B': 10, 'C': 3 }
};

console.log(dijkstra(graph, 'A'));
// Expected output: { A: 0, B: 4, C: 2, D: 5 }
