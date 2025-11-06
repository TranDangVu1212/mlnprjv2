#!/bin/bash

echo "========================================"
echo "DONG TIEN QUA CAC TRIEU DAI"
echo "Vietnamese Currency Exhibition Setup"
echo "========================================"
echo ""

echo "[1/4] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
echo "Node.js found: $(node --version)"

echo ""
echo "[2/4] Installing dependencies..."
echo "This may take a few minutes..."
npm install

if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies!"
    exit 1
fi

echo ""
echo "[3/4] Checking build..."
npm run build

if [ $? -ne 0 ]; then
    echo "WARNING: Build had issues. Trying dev mode..."
fi

echo ""
echo "[4/4] Starting development server..."
echo ""
echo "========================================"
echo "Server will start at http://localhost:3000"
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

npm run dev
