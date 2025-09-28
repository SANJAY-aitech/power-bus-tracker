# Punjab Bus Tracker - Real-Time Backend Integration

## How to Run

### 1. Start the Python Backend

1. Open a terminal in the project folder.
2. Install dependencies:
   ```bash
   pip install flask pandas
   ```
3. Start the server:
   ```bash
   python server.py
   ```
   The backend will run at http://localhost:5000

### 2. Run the Frontend

- Open `index.html` in your browser (or use Live Server in your editor).
- When the driver updates details (Start Trip, End Trip, Update Status, Report Crowd), the frontend will send updates to the backend, which will update `extended_bus_data.csv` in real time.

## Notes
- Make sure the backend is running before using driver update features.
- The backend writes to `sample_bus_data1.csv` in the project folder.
- You can view or edit the CSV in Excel or any text editor.

---

If you need to customize which fields are sent, edit the integration in `app.js` and the backend logic in `server.py`.
