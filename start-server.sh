#!/bin/bash

echo "🔧 JulleyOnline Server Manager"
echo "=================================="

# Kill any existing processes
echo "🛑 Stopping any existing servers..."
pkill -f "node.*next" 2>/dev/null || true
sleep 2

# Clear cache
echo "🧹 Clearing Next.js cache..."
rm -rf .next

# Get WSL IP
WSL_IP=$(ip addr show eth0 | grep 'inet ' | awk '{print $2}' | cut -d/ -f1)

# Start server with explicit bindings
echo "🚀 Starting Next.js server..."
echo ""
echo "Server will be available at:"
echo "  👉 http://127.0.0.1:3000"
echo "  👉 http://${WSL_IP}:3000"
echo ""

# Start with explicit host binding
HOSTNAME=0.0.0.0 PORT=3000 exec npm run dev