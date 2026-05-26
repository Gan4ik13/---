# MasterService - Start Here

## Step 1: Install Node.js
- Go to https://nodejs.org
- Click green "LTS" button
- Download and install
- Restart computer

## Step 2: Create Database (free)
- Go to https://supabase.com
- Sign up with Google
- Click "New Project"
- Wait 1-2 minutes
- Click gear icon (left sidebar) -> Database -> Connection string
- Copy the URI string

## Step 3: Configure .env
- Open file `.env` in this folder with Notepad
- Find line: DATABASE_URL="..."
- Paste your Supabase connection string inside quotes
- Save file (Ctrl+S)

## Step 4: Run
- Windows: double-click `QUICK_START.bat`
- Mac/Linux: open terminal in this folder, run: `bash QUICK_START.sh`

## After start
- Open browser: http://localhost:3000
- Admin panel: http://localhost:3000/admin

## Problems?
- Run `DEBUG.bat` and send screenshot
- Or copy error text from terminal
