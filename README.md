# 🌍 Intelligent Route Planner Using Graph Algorithms

A full-stack Graph-Based Route Optimization System that finds the best path between locations using Dijkstra’s Algorithm and visualizes routes on an interactive map using React + Leaflet.

---

## 🚀 Features

- 📍 Shortest path between nodes (A–E sample graph)
- ⚡ Dijkstra’s Algorithm for optimal routing
- 🗺️ Interactive map visualization (Leaflet + OpenStreetMap)
- 🌐 FastAPI backend for route computation
- 🎯 React frontend integration with APIs
- 🌈 Clean modern UI dashboard

---

## 🧠 Problem Statement

Real-world navigation systems (Google Maps, Uber, delivery apps) need efficient routing systems to minimize distance, time, and cost.

This project demonstrates:
- Graph-based route optimization
- Shortest path computation
- Real-world application of DSA concepts

---

## ⚙️ Tech Stack

Frontend:
- React (Vite)
- Leaflet.js
- Axios
- CSS

Backend:
- FastAPI
- Python
- NetworkX
- Dijkstra Algorithm

---

## 🏗️ Architecture

User Input (Source, Destination)
        ↓
React Frontend
        ↓
FastAPI Backend
        ↓
Graph Processing (Dijkstra Algorithm)
        ↓
Shortest Path Result
        ↓
Map Visualization (Leaflet)

---

## 📁 Project Structure

Smart Route Navigator/
│
├── backend/
│   ├── main.py
│   ├── graph.py
│   ├── algorithms.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── style.css
│
└── README.md

---

## ⚡ How to Run

### Backend
cd backend
pip install fastapi uvicorn networkx
uvicorn main:app --reload

Backend runs at:
http://127.0.0.1:8000

---

### Frontend
cd frontend
npm install
npm run dev

Frontend runs at:
http://localhost:5173

---

## 📡 API Endpoint

GET /route?src=A&dst=E

Response:
{
  "best_path": ["A", "C", "D", "E"],
  "distance": 12
}

---

## 🧪 Sample Graph

Nodes:
A, B, C, D, E

Edges:
A-B (4), A-C (2)
B-D (5), C-D (8)
C-E (10), D-E (2)
B-E (7)

---

## 📌 Key Features

- Graph-based routing system
- Dijkstra shortest path algorithm
- REST API backend
- Interactive map visualization
- Clean UI dashboard
- Real-world navigation simulation

---

## 🧠 DSA Concepts Used

- Graph Representation (Adjacency List)
- Dijkstra’s Algorithm
- Greedy Approach
- Weighted Graphs
- Shortest Path Optimization

---

## 🎯 Learning Outcomes

- Graph algorithms in real-world systems
- Full-stack integration (Python + React)
- API development with FastAPI
- UI visualization of algorithms

---

## 🔮 Future Improvements

- 🚗 Animated route movement
- 🌍 Real city map integration
- ⚡ A* algorithm optimization
- 📍 Click-to-select map nodes
- 🌙 Dark mode UI
- 📊 Multiple route suggestions

---

## 👨‍💻 Author

Aarthi Kole

- Full Stack Developer (Learner)
- DSA Enthusiast
- Project-Based Learning

---

## ⭐ Support

If you like this project:
- Star the repo ⭐
- Fork it 🍴
- Improve it 🚀

---

## 🏁 Final Note

This project demonstrates how Data Structures & Algorithms power real-world systems like Google Maps, Uber, and delivery networks.
