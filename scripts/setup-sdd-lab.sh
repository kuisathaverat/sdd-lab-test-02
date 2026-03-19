#!/usr/bin/env bash
#
# setup-sdd-lab.sh - Automated Spec-Driven Development Lab Setup
#
# Creates a new GitHub repository with the SDD lab starter code and
# sets up the environment for learning Spec-Driven Development.
#
# Usage:
#   bash setup-sdd-lab.sh                    # Interactive mode
#   bash setup-sdd-lab.sh --repo sdd-lab     # Specify repo name
#   bash setup-sdd-lab.sh --help             # Show help
#
# Requirements:
#   - GitHub CLI (gh) installed and authenticated
#   - Git installed
#   - Admin access to create repositories
#   - Node.js 18+ and npm

set -euo pipefail

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default values
REPO_NAME=""
INTERACTIVE=true
VERBOSE=false

##############################################################################
# Helper Functions
##############################################################################

info() {
    echo -e "${BLUE}ℹ️${NC}  $*"
}

success() {
    echo -e "${GREEN}✅${NC} $*"
}

warning() {
    echo -e "${YELLOW}⚠️${NC}  $*"
}

error() {
    echo -e "${RED}❌${NC} $*"
}

show_help() {
    cat << 'EOF'
Automated Spec-Driven Development Lab Setup

USAGE:
  bash setup-sdd-lab.sh [OPTIONS]

OPTIONS:
  --repo NAME         Repository name (default: sdd-lab)
  --help              Show this help message
  --verbose           Show detailed output

EXAMPLES:
  # Interactive setup
  bash setup-sdd-lab.sh

  # Specify repository name
  bash setup-sdd-lab.sh --repo my-sdd-lab

REQUIREMENTS:
  - GitHub CLI (gh) must be installed and authenticated
  - Git must be installed
  - Node.js 18+ and npm must be installed
  - Ability to create public/private repositories

WHAT THIS SCRIPT DOES:
  1. Creates a new GitHub repository
  2. Initializes it with SDD lab starter code (Tic-Tac-Toe game)
  3. Sets up the specs/ directory with a template
  4. Installs npm dependencies
  5. Runs verification checks

EOF
    exit 0
}

##############################################################################
# Parse Arguments
##############################################################################

while [[ $# -gt 0 ]]; do
    case $1 in
        --repo)
            REPO_NAME="$2"
            INTERACTIVE=false
            shift 2
            ;;
        --help)
            show_help
            ;;
        --verbose)
            VERBOSE=true
            export VERBOSE
            shift
            ;;
        *)
            error "Unknown option: $1"
            show_help
            ;;
    esac
done

##############################################################################
# Prerequisite Checks
##############################################################################

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║   Spec-Driven Development Lab - Automated Setup          ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

info "Checking prerequisites..."

# Check gh CLI
if ! command -v gh &> /dev/null; then
    error "GitHub CLI (gh) not found. Install from: https://cli.github.com"
    exit 1
fi
success "GitHub CLI installed: $(gh --version | head -1)"

# Check Git
if ! command -v git &> /dev/null; then
    error "Git not found. Please install Git"
    exit 1
fi
success "Git installed: $(git --version)"

# Check Node.js
if ! command -v node &> /dev/null; then
    error "Node.js not found. Please install Node.js 18+"
    exit 1
fi
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    error "Node.js version is too old (found v$NODE_VERSION, need 18+)"
    exit 1
fi
success "Node.js installed: $(node --version)"

# Check npm
if ! command -v npm &> /dev/null; then
    error "npm not found. Please install npm"
    exit 1
fi
success "npm installed: $(npm --version)"

echo ""

##############################################################################
# Get Repository Name
##############################################################################

if [ -z "$REPO_NAME" ] && [ "$INTERACTIVE" = true ]; then
    info "What would you like to name your SDD lab repository?"
    echo "   Default: sdd-lab"
    read -r -p "   Repository name: " REPO_NAME || REPO_NAME=""
fi

# Use default if empty
if [ -z "$REPO_NAME" ]; then
    REPO_NAME="sdd-lab"
fi

info "Repository name: $REPO_NAME"

##############################################################################
# Get GitHub User
##############################################################################

info "Getting GitHub account info..."
GITHUB_USER=$(gh api user --jq '.login')
success "GitHub user: $GITHUB_USER"

##############################################################################
# Check for Starter Code
##############################################################################

info "Checking for SDD lab starter code..."

# Check if we already have the starter code files
if [ ! -f "package.json" ] && [ ! -d "src" ]; then
    info "Downloading SDD lab starter code from GitHub..."

    # Create a temporary directory for download
    TEMP_DIR=$(mktemp -d)
    # shellcheck disable=SC2064
    trap "rm -rf '$TEMP_DIR'" EXIT

    # Clone the starter code
    git clone --depth 1 --filter=blob:none --sparse \
        https://github.com/elastic/observability-robots.git "$TEMP_DIR" || {
        error "Failed to clone starter code"
        exit 1
    }

    # Sparse checkout only the SDD lab files
    cd "$TEMP_DIR" || exit 1
    git sparse-checkout set docs/ai-agents/labs/sdd
    cd - || exit 1

    # Copy starter code to current directory
    cp -r "$TEMP_DIR/docs/ai-agents/labs/sdd/"* . || {
        error "Failed to copy starter code"
        exit 1
    }

    success "Downloaded SDD lab starter code"
else
    success "Found existing SDD lab files"
fi

##############################################################################
# Initialize Git Repository
##############################################################################

info "Initializing git repository..."

if [ ! -d ".git" ]; then
    git init
    success "Initialized git repository"
else
    success "Repository already initialized"
fi

# Create git config if needed
if ! git config --get user.name &> /dev/null; then
    warning "Git user not configured, using GitHub user"
    git config user.name "$GITHUB_USER"
    git config user.email "$GITHUB_USER@users.noreply.github.com"
fi

##############################################################################
# Create Repository on GitHub
##############################################################################

info "Creating GitHub repository..."

if gh repo view "$GITHUB_USER/$REPO_NAME" &> /dev/null; then
    error "Repository $GITHUB_USER/$REPO_NAME already exists"
    exit 1
fi

gh repo create "$REPO_NAME" \
    --public \
    --source=. \
    --remote=origin \
    --push \
    --description "Spec-Driven Development Lab: Learn when and how to use specs with AI agents" || {
    error "Failed to create repository"
    exit 1
}

success "Created repository: https://github.com/$GITHUB_USER/$REPO_NAME"

##############################################################################
# Set Up Lab Files
##############################################################################

info "Setting up SDD lab files..."

# Ensure specs directory exists
mkdir -p specs
success "Created specs/ directory"

# Create .gitignore if it doesn't exist
if [ ! -f .gitignore ]; then
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
package-lock.json
yarn.lock

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Build
dist/
build/
.next/

# Environment
.env
.env.local

# Test coverage
coverage/
.nyc_output/
EOF
    success "Created .gitignore"
fi

##############################################################################
# Create Initial Commit
##############################################################################

info "Creating initial commit..."

git add -A
git commit -m "chore: initialize SDD lab repository" --allow-empty

success "Initial commit created"

##############################################################################
# Install Dependencies
##############################################################################

info "Installing npm dependencies..."
npm install > /dev/null 2>&1
success "Dependencies installed"

##############################################################################
# Verification
##############################################################################

info "Running verification checks..."
echo ""

# Check Node modules
if [ -d "node_modules" ]; then
    success "npm packages installed"
else
    warning "npm packages not found"
fi

# Check for key files
for file in package.json tsconfig.json vite.config.ts; do
    if [ -f "$file" ]; then
        success "Found $file"
    else
        warning "Missing $file"
    fi
done

# Check for src directory
if [ -d "src" ]; then
    success "Found src/ directory with $(find src -type f | wc -l) files"
fi

# Check for specs template
if [ -f "specs/spec-template.md" ]; then
    success "Found specs/spec-template.md"
else
    warning "specs/spec-template.md not found"
fi

##############################################################################
# Run Type Check
##############################################################################

info "Running TypeScript type check..."
if npm run type-check > /dev/null 2>&1; then
    success "TypeScript check passed"
else
    warning "TypeScript check had warnings (non-blocking)"
fi

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║   ✅ Setup Complete!                                    ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""
success "Repository created: https://github.com/$GITHUB_USER/$REPO_NAME"
echo ""
info "Next steps:"
echo "   1. Clone your repository: git clone https://github.com/$GITHUB_USER/$REPO_NAME"
echo "   2. Follow the SDD lab guide at: docs/ai-agents/spec-driven-development/00-setup-lab.md"
echo "   3. Start with Lab 00 and Lab 01"
echo ""
info "Repository details:"
echo "   URL: https://github.com/$GITHUB_USER/$REPO_NAME"
echo "   Name: $REPO_NAME"
echo "   Owner: $GITHUB_USER"
echo ""
success "Ready to learn Spec-Driven Development! 🚀"
echo ""
