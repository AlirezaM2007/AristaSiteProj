# AristaSiteProj

Starter repository for the Arista exam-consulting website.

## Structure
- `backend_cpp/`: C++ backend starter (CMake, C++17)
- `webapp/`: React + Vite frontend starter
- `docs/`: project notes

## Requirements
- CMake and a C++17 compiler
- Node.js 20+ and npm

## Run the frontend
```bash
cd webapp
npm install
npm run dev
```

## Build the backend
```bash
cd backend_cpp
cmake -S . -B build
cmake --build build
./build/arista_server
```

The backend is intentionally a clean placeholder. Authentication, persistence, roles,
and the API contract will be implemented in the next steps.
