# 🚀 How to Run the Student Dashboard

## Quick Start Guide

### ✅ Method 1: Simplest (No Installation)
1. **Double-click** `index.html` 
2. It will open in your default browser
3. Done! 🎉

### ✅ Method 2: VS Code Live Server (Recommended)
1. Open VS Code
2. Install **Live Server** extension (if not installed)
   - Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac)
   - Search "Live Server"
   - Click Install
3. Right-click on `index.html`
4. Select **"Open with Live Server"**
5. Browser opens automatically with live reload! 🔥

### ✅ Method 3: Python Server
**Windows/Mac/Linux:**
```bash
# Python 3
python server.py

# Or if python3
python3 server.py
```
Then open: **http://localhost:8000**

### ✅ Method 4: Node.js Server
**First time setup:**
```bash
# Install Node.js if not installed
# Download from: https://nodejs.org/

# Then run:
node server.js
```
Then open: **http://localhost:8000**

**Or with npm:**
```bash
npm start
```

### ✅ Method 5: Simple Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open: **http://localhost:8000**

## 📋 Requirements

- **Web Browser** (Chrome, Firefox, Safari, Edge)
- **Internet Connection** (for Font Awesome icons and Google Fonts)

### Optional (for server methods):
- **Python 3.x** (for Python server)
- **Node.js** (for Node.js server)
- **VS Code** (for Live Server extension)

## 🎯 Recommended Method

**For Development:** Use **VS Code Live Server** (Method 2)
- Auto-reload on file changes
- Easy to use
- No command line needed

**For Quick View:** Just **double-click index.html** (Method 1)
- Fastest way
- No setup required

## 🐛 Troubleshooting

### Problem: Icons not showing
**Solution:** Check internet connection. Font Awesome loads from CDN.

### Problem: Styles not working
**Solution:** 
- Make sure `styles.css` is in the same folder
- Check browser console (F12) for errors

### Problem: Server won't start
**Solution:**
- Check if port 8000 is already in use
- Try a different port: Change `PORT = 8000` to `PORT = 3000` in server files

### Problem: "python not found"
**Solution:**
- Install Python from python.org
- Or use `python3` instead of `python`

## 📱 Testing on Mobile

1. Find your computer's IP address:
   - Windows: `ipconfig` (look for IPv4)
   - Mac/Linux: `ifconfig` or `ip addr`
2. Start server (Method 3, 4, or 5)
3. On your phone, open: `http://YOUR_IP:8000`
   - Example: `http://192.168.1.100:8000`

## ✨ That's It!

Choose any method above and start exploring the dashboard! 🎓

