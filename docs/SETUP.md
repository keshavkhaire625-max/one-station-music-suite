# Setup Guide

## Development Environment

### Requirements
- Node.js 16 or higher
- npm or yarn
- Git

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/keshavkhaire625-max/one-station-music-suite.git
cd one-station-music-suite
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment template:
```bash
cp .env.example .env
```

4. Start development server:
```bash
npm run dev
```

## Configuration

Edit `.env` file with your settings:
```
NODE_ENV=development
PORT=3000
DEBUG=true
```

## Troubleshooting

### Port already in use
Change the PORT in `.env`

### Module not found
Run `npm install` again

### Permission denied
Check file permissions: `chmod +x src/index.js`
