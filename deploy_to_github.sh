#!/bin/bash

# SwankyBoyz Blog - GitHub Pages Deployment Script
# This script automates the deployment to GitHub Pages

set -e  # Exit on any error

echo "🚀 SwankyBoyz Blog - GitHub Pages Deployment"
echo "============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}Error: Git is not installed. Please install Git and try again.${NC}"
    exit 1
fi

# Get user input
echo -e "${BLUE}Setting up your SwankyBoyz blog...${NC}"
echo ""

read -p "Enter your GitHub username: " github_username
if [[ -z "$github_username" ]]; then
    echo -e "${RED}Error: GitHub username is required${NC}"
    exit 1
fi

read -p "Enter repository name (default: swankyboyz-blog): " repo_name
repo_name=${repo_name:-swankyboyz-blog}

read -p "Do you want to create a new repository? (y/n): " create_repo
read -p "Do you have GitHub CLI installed? (y/n): " has_gh_cli

# Initialize git repository
echo -e "${YELLOW}Initializing git repository...${NC}"
git init
git add .
git commit -m "Initial SwankyBoyz blog setup - premium men's lifestyle content"

# Create repository if requested
if [[ $create_repo == "y" || $create_repo == "Y" ]]; then
    if [[ $has_gh_cli == "y" || $has_gh_cli == "Y" ]]; then
        echo -e "${YELLOW}Creating repository with GitHub CLI...${NC}"
        gh repo create "$repo_name" --public --description "SwankyBoyz - Premium men's lifestyle and grooming blog"
        git remote add origin "https://github.com/$github_username/$repo_name.git"
    else
        echo -e "${YELLOW}Please create the repository manually:${NC}"
        echo "1. Go to https://github.com/new"
        echo "2. Repository name: $repo_name"
        echo "3. Make it public"
        echo "4. Don't initialize with README (we have files already)"
        echo "5. Click 'Create repository'"
        echo ""
        read -p "Press Enter after creating the repository..."
        git remote add origin "https://github.com/$github_username/$repo_name.git"
    fi
else
    git remote add origin "https://github.com/$github_username/$repo_name.git"
fi

# Push to GitHub
echo -e "${YELLOW}Pushing to GitHub...${NC}"
git branch -M main
git push -u origin main

# Enable GitHub Pages
echo -e "${YELLOW}Enabling GitHub Pages...${NC}"
if [[ $has_gh_cli == "y" || $has_gh_cli == "Y" ]]; then
    # Try to enable Pages via GitHub CLI (if supported)
    echo "Attempting to enable GitHub Pages via CLI..."
    gh api \
        --method POST \
        -H "Accept: application/vnd.github+json" \
        "/repos/$github_username/$repo_name/pages" \
        -f "source[branch]=main" -f "source[path]=/" 2>/dev/null || {
        echo -e "${YELLOW}Please enable GitHub Pages manually (instructions below)${NC}"
    }
else
    echo -e "${YELLOW}Please enable GitHub Pages manually:${NC}"
fi

echo ""
echo -e "${BLUE}Manual GitHub Pages Setup:${NC}"
echo "1. Go to https://github.com/$github_username/$repo_name/settings/pages"
echo "2. Under 'Source', select 'Deploy from a branch'"
echo "3. Choose 'main' branch and '/ (root)' folder"
echo "4. Click 'Save'"

# Site URLs
echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
echo ""
echo -e "${BLUE}Your site will be available at:${NC}"
echo "🌐 https://$github_username.github.io/$repo_name/"
echo ""
echo -e "${BLUE}Custom domain setup (optional):${NC}"
echo "1. Go to repository Settings → Pages"
echo "2. Add your custom domain (e.g., swankyboyz.com)"
echo "3. Update DNS records:"
echo "   - CNAME record: www → $github_username.github.io"
echo "   - A records for apex domain:"
echo "     185.199.108.153"
echo "     185.199.109.153" 
echo "     185.199.110.153"
echo "     185.199.111.153"

# Next steps
echo ""
echo -e "${YELLOW}📋 Next Steps:${NC}"
echo "1. Wait 5-10 minutes for GitHub Pages to deploy"
echo "2. Edit admin/config.json to add your API keys and affiliate IDs"
echo "3. Set up affiliate program accounts (Amazon, ShareASale, etc.)"
echo "4. Configure Google Analytics in admin/config.json"
echo "5. Test all functionality on the live site"
echo "6. Update social media links in footer"

# Configuration reminder
echo ""
echo -e "${RED}⚠️  Important Configuration Required:${NC}"
echo "Before going live, update these files:"
echo "• admin/config.json - Add API keys and affiliate IDs"
echo "• Update social media links in all HTML files"
echo "• Replace placeholder images with your own content"
echo "• Test affiliate links and email signup"

echo ""
echo -e "${GREEN}🎉 Happy blogging with SwankyBoyz!${NC}"
echo ""

# Open browser to repository (optional)
read -p "Open repository in browser? (y/n): " open_browser
if [[ $open_browser == "y" || $open_browser == "Y" ]]; then
    if command -v open &> /dev/null; then
        open "https://github.com/$github_username/$repo_name"
    elif command -v xdg-open &> /dev/null; then
        xdg-open "https://github.com/$github_username/$repo_name"
    else
        echo "Please visit: https://github.com/$github_username/$repo_name"
    fi
fi