from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from graph import create_graph
from algorithms import shortest_path, alternative_paths

app = FastAPI()

# 🔥 FIX CORS (IMPORTANT FOR FRONTEND)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

G = create_graph()

@app.get("/")
def home():
    return {"message": "Smart Route Navigator v4 🚀"}

# ⚡ BEST ROUTE
@app.get("/route")
def route(src: str, dst: str):
    path, dist = shortest_path(G, src, dst)

    return {
        "best_path": path,
        "distance": dist
    }

# 🌈 MULTIPLE ROUTES (NEW FEATURE)
@app.get("/routes")
def routes(src: str, dst: str):
    return {
        "alternatives": alternative_paths(G, src, dst)
    }