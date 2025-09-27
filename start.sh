#!/bin/bash

echo "🏠 Advanced Housing Price Predictor - Quick Start"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo ""
    echo "Please install Node.js first:"
    echo "1. Go to https://nodejs.org/"
    echo "2. Download and install the LTS version"
    echo "3. Restart your terminal and run this script again"
    echo ""
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found! Make sure you're in the project directory."
    exit 1
fi

echo "📦 Installing dependencies..."
echo ""

# Install dependencies
if command -v pnpm &> /dev/null; then
    echo "Using pnpm..."
    pnpm install
elif command -v yarn &> /dev/null; then
    echo "Using yarn..."
    yarn install
else
    echo "Using npm..."
    npm install
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "🚀 Starting the development server..."
echo "   The app will open at: http://localhost:3000"
echo ""
echo "📊 Features available:"
echo "   • Real-time price predictions (mock data)"
echo "   • Future price forecasting"
echo "   • Market analysis and trends"
echo "   • Interactive charts and visualizations"
echo ""
echo "💡 No API keys required - everything works with realistic mock data!"
echo ""

# Start the development server
if command -v pnpm &> /dev/null; then
    pnpm dev
elif command -v yarn &> /dev/null; then
    yarn dev
else
    npm run dev
fi
