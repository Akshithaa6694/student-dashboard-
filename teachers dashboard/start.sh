#!/bin/bash

echo "========================================"
echo "  Student Dashboard System"
echo "========================================"
echo ""
echo "Starting server..."
echo ""
echo "Server will open in your browser automatically"
echo "Press Ctrl+C to stop the server"
echo ""
echo "========================================"
echo ""

# Try Python 3 first
if command -v python3 &> /dev/null; then
    python3 server.py
# Try Python 2
elif command -v python &> /dev/null; then
    python server.py
# Try Node.js
elif command -v node &> /dev/null; then
    node server.js
else
    echo ""
    echo "ERROR: Could not start server!"
    echo ""
    echo "Please install one of the following:"
    echo "- Python 3: https://www.python.org/"
    echo "- Node.js: https://nodejs.org/"
    echo ""
    echo "Or simply open index.html in your browser"
    echo ""
    exit 1
fi

