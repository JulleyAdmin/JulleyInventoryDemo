#!/bin/bash

# JulleyOnline Development Server Startup Script
# This script ensures proper connectivity in WSL2 environments

echo "🚀 Starting JulleyOnline Development Server..."
echo ""

# Kill any existing Next.js processes
pkill -f "next dev" 2>/dev/null || true
sleep 1

# Get the WSL2 IP address
WSL_IP=$(ip addr show eth0 | grep -oP '(?<=inet\s)\d+(\.\d+){3}')

# Clear any existing Next.js cache for clean startup
if [ -d ".next" ]; then
    echo "🧹 Clearing Next.js cache..."
    rm -rf .next
fi

echo ""
echo "🌐 Starting Next.js development server..."
echo "=================================="
echo ""

# Start the development server bound to all interfaces
npm run dev -- --hostname 0.0.0.0 --port 3000 &
SERVER_PID=$!

# Wait for server to start
echo "⏳ Waiting for server to start..."
sleep 8

# Check if server started successfully
if ps -p $SERVER_PID > /dev/null; then
    echo ""
    echo "✅ Server started successfully!"
    echo ""
    echo "🔗 Access your application at:"
    echo "=================================="
    echo "  From Windows Browser (use these):"
    echo "  👉 http://127.0.0.1:3000"
    echo "  👉 http://${WSL_IP}:3000"
    echo ""
    echo "  Alternative URLs:"
    echo "  - http://localhost:3000 (may not work in WSL2)"
    echo "=================================="
    echo ""
    echo "📝 Tip: Use 127.0.0.1 or the WSL IP for best results"
    echo "🛑 Press Ctrl+C to stop the server"
    echo ""
    
    # Keep the script running
    wait $SERVER_PID
else
    echo ""
    echo "❌ Failed to start server. Please check the logs above."
    exit 1
fi