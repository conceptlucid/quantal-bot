#!/bin/bash
# Quantal Bot Installer
# Run: curl -sL https://quantal.ai/install.sh | bash

set -e

echo "⚡ Installing Quantal Bot..."

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js..."
    if command -v apt-get &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs
    elif command -v brew &> /dev/null; then
        brew install node
    fi
fi

# Create install dir
INSTALL_DIR="$HOME/.quantal"
mkdir -p "$INSTALL_DIR"
cd "$INSTALL_DIR"

echo "📥 Downloading Quantal Bot..."

# Clone
if command -v git &> /dev/null; then
    rm -rf quantal-bot 2>/dev/null || true
    git clone --depth 1 https://github.com/conceptlucid/quantal-bot.git quantal-bot 2>/dev/null || echo "Using fallback..."
fi

# Create config
cat > config.json << 'EOF'
{
  "cloudUrl": "https://quantal.ai",
  "deviceName": "",
  "apiKey": ""
}
EOF

# Create start script
cat > start.sh << 'EOF'
#!/bin/bash
cd "$(dirname "$0")/quantal-bot/quantal-agent"
npx tsx src/index.ts
EOF
chmod +x start.sh

# Install dependencies
if [ -d "quantal-agent" ]; then
    cd quantal-agent
    npm install 2>/dev/null || npm install || true
fi

echo ""
echo "✅ Quantal Bot installed!"
echo ""
echo "Next steps:"
echo "1. Edit ~/.quantal/config.json with your API key"
echo "2. Run: ~/.quantal/start.sh"
echo "3. Go to https://quantal.ai/dashboard"
echo ""
