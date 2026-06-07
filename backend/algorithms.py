import networkx as nx

def shortest_path(G, src, dst):
    path = nx.dijkstra_path(G, src, dst, weight="weight")
    dist = nx.dijkstra_path_length(G, src, dst, weight="weight")
    return path, dist


def alternative_paths(G, src, dst):
    """
    Returns multiple intelligent routes (like Google Maps alternatives)
    """
    paths = list(nx.all_simple_paths(G, src, dst))

    results = []

    for p in paths:
        cost = 0
        for i in range(len(p)-1):
            cost += G[p[i]][p[i+1]]["weight"]

        results.append({
            "path": p,
            "distance": cost
        })

    # sort best first
    results.sort(key=lambda x: x["distance"])

    return results[:3]  # top 3 routes