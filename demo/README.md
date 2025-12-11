# Tile Poll Demo

This demo shows a responsive grid with 8 tiles. Clicking a tile enlarges it and reveals a small poll you can vote on.

Features:
- 8 interactive tiles with polls (Yes/No)
- Click to open and expand a tile
- Voting stored in localStorage, which prevents multiple votes from the same browser for the same tile
- Responsive layout; accessible keyboard navigation (Enter/Space) and Escape to close

To run:
1. Open `demo/index.html` in any browser (e.g., double-click the file or serve it with a simple static server).

Optional (from command line):

For Python 3.x:

```powershell
# Serve at http://localhost:8000
python -m http.server -d demo 8000
```

Open `http://localhost:8000` in your browser to view the demo.

Notes: This is a simple client-only demo. For real polls, you'd want to use an authenticated API and a server-side vote store to prevent fraud.