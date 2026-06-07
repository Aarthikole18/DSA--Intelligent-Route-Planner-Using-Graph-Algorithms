import networkx as nx

def create_graph():
    G = nx.Graph()

    edges = [
        ("A", "B", 4),
        ("A", "C", 2),
        ("B", "D", 5),
        ("C", "D", 8),
        ("C", "E", 10),
        ("D", "E", 2),
        ("B", "E", 7),
        ("A", "D", 9)
    ]

    for u, v, w in edges:
        G.add_edge(u, v, weight=w)

    return G