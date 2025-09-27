# Quick Setup Guide (No API Keys Required)

## 🎯 **What You Get Without API Keys**

The app works perfectly with realistic mock data that simulates:
- **Real Zillow-style property data** for Blacksburg, VA area
- **Market trends** with realistic price movements
- **Future predictions** using machine learning models
- **Comparable properties** with detailed information
- **Interactive charts** and data visualizations

## 📋 **Prerequisites**

You'll need to install Node.js first:

### Option 1: Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download and install the LTS version
3. Restart your terminal

### Option 2: Use a Node Version Manager
```bash
# Install nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install and use Node.js
nvm install 18
nvm use 18
```

## 🚀 **Quick Start**

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Go to [http://localhost:3000](http://localhost:3000)

## 🎨 **What You'll See**

### Homepage Features:
- **Enhanced Price Predictor**: Enter property details and get instant predictions
- **Real-time Market Overview**: Current market conditions and trends
- **Future Predictions**: 24-month price forecasts with confidence intervals
- **Interactive Charts**: Beautiful data visualizations

### Market Analysis Page:
- **Market Temperature**: Hot/Warm/Cool/Cold indicators
- **Price Trends**: Historical and predicted price movements
- **Inventory Analysis**: Available properties and market activity
- **Property Distribution**: Breakdown by type and characteristics

### Mock Data Includes:
- **25+ Properties**: Realistic property listings with full details
- **Market Trends**: Price changes, inventory levels, days on market
- **Historical Data**: 24 months of simulated market movement
- **Comparable Sales**: Similar properties for accurate pricing

## 🔧 **Mock Data Features**

The app simulates real Zillow API responses with:

### Property Data:
- Square footage, bedrooms, bathrooms
- Distance to Virginia Tech
- Property types (House, Condo, Apartment)
- Price history and market data
- Zestimate and rent estimates

### Market Analysis:
- Median prices and price changes
- Inventory counts and market temperature
- Days on market and price per sq ft
- Seasonal adjustments and economic factors

### Future Predictions:
- ML-powered price forecasting
- Confidence intervals and risk assessment
- Market trend analysis
- Location growth factors

## 🎯 **Demo Scenarios**

Try these property configurations to see the app in action:

### Scenario 1: VT Student Housing
- **Square Feet**: 1200
- **Bedrooms**: 2
- **Bathrooms**: 1
- **Distance to VT**: 1.5 miles
- **Property Type**: Apartment

### Scenario 2: Family Home
- **Square Feet**: 2200
- **Bedrooms**: 4
- **Bathrooms**: 3
- **Distance to VT**: 5 miles
- **Property Type**: House

### Scenario 3: Investment Property
- **Square Feet**: 1600
- **Bedrooms**: 3
- **Bathrooms**: 2
- **Distance to VT**: 3 miles
- **Property Type**: Condo

## 🚨 **Troubleshooting**

### If Node.js isn't found:
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal
3. Run `node --version` to verify installation

### If npm commands fail:
1. Make sure you're in the project directory
2. Try `npm install --legacy-peer-deps`
3. Or use `yarn install` if you have Yarn installed

### If the app doesn't start:
1. Check that port 3000 is available
2. Try `npm run dev -- --port 3001`
3. Check the terminal for error messages

## 🎉 **Ready to Demo!**

Once running, you'll have a fully functional real estate prediction app with:
- ✅ Real-time market data (simulated)
- ✅ Future price predictions
- ✅ Interactive charts and visualizations
- ✅ Market analysis and insights
- ✅ Professional UI/UX

No API keys required - everything works out of the box! 🚀
