#!/bin/bash

echo "🚀 Setting up Job Portal Multi-Project Frontend..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Install shared-ui first
echo -e "${BLUE}📦 Installing shared-ui...${NC}"
cd shared-ui
npm install
npm run build
echo -e "${GREEN}✅ shared-ui installed and built${NC}"
echo ""

# Install jobseeker-frontend
echo -e "${BLUE}📦 Installing jobseeker-frontend...${NC}"
cd ../jobseeker-frontend
npm install
echo -e "${GREEN}✅ jobseeker-frontend installed${NC}"
echo ""

# Install employer-frontend
echo -e "${BLUE}📦 Installing employer-frontend...${NC}"
cd ../employer-frontend
npm install
echo -e "${GREEN}✅ employer-frontend installed${NC}"
echo ""

# Install admin-frontend
echo -e "${BLUE}📦 Installing admin-frontend...${NC}"
cd ../admin-frontend
npm install
echo -e "${GREEN}✅ admin-frontend installed${NC}"
echo ""

cd ..

echo -e "${GREEN}🎉 All projects installed successfully!${NC}"
echo ""
echo "To run the projects:"
echo ""
echo "  Terminal 1: cd jobseeker-frontend && npm run dev  (http://localhost:5000)"
echo "  Terminal 2: cd employer-frontend && npm run dev   (http://localhost:5001)"
echo "  Terminal 3: cd admin-frontend && npm run dev      (http://localhost:5002)"
echo ""
