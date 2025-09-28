from flask import Flask, request, jsonify, send_from_directory
import pandas as pd
from datetime import datetime
import os

app = Flask(__name__)
CSV_FILE = 'bus_data.csv'

# Enable CORS for frontend
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE')
    return response

@app.errorhandler(Exception)
def handle_exception(e):
    response = jsonify({'success': False, 'error': str(e)})
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response, 500

@app.errorhandler(404)
def handle_404(e):
    response = jsonify({'success': False, 'error': 'Endpoint not found'})
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response, 404

@app.route('/update_bus', methods=['POST'])
def update_bus():
    data = request.json
    trip_date = data.get('trip_date')
    bus_id = data.get('bus_id')
    route_id = data.get('route_id')
    driver_id = data.get('driver_id')
    stop_id = data.get('stop_id')  # e.g., 'sd01'
    crowd_lev = data.get('crowd_lev')
    emergency = data.get('emergency')
    action = data.get('action')  # 'start_trip', 'end_trip', 'crowd_report', 'issue_report'
    now = datetime.now().strftime('%H:%M:%S')
    today = datetime.now().strftime('%Y-%m-%d')

    # Load CSV
    if os.path.exists(CSV_FILE):
        df = pd.read_csv(CSV_FILE)
        # Add driver_id column if missing
        if 'driver_id' not in df.columns:
            df['driver_id'] = ''
    else:
        return jsonify({'success': False, 'error': 'CSV not found'}), 404

    # Handle different actions
    if action == 'start_trip':
        # Create new trip entry or update existing
        mask = (
            (df['trip_date'] == (trip_date or today)) &
            (df['bus_id'] == bus_id) &
            (df['route_id'] == route_id)
        )

        if mask.any():
            idx = df[mask].index[0]
            df.at[idx, 'start_time'] = now
            df.at[idx, 'end_time'] = ''  # Clear end_time when starting
            if driver_id:
                df.at[idx, 'driver_id'] = driver_id
        else:
            # Create new row
            new_row = {
                'trip_date': trip_date or today,
                'bus_id': bus_id,
                'route_id': route_id,
                'driver_id': driver_id or '',
                'start_time': now,
                'end_time': '',
                'crowd_lev': 'SEATS_AVAILABLE',
                'emergency': 'NONE'
            }
            # Add empty stop columns
            for col in ['SM01', 'sd00', 'sd01', 'sd02', 'sd03', 'sd04', 'SM02']:
                new_row[col] = ''
            df = pd.concat([df, pd.DataFrame([new_row])], ignore_index=True)
    
    elif action == 'end_trip':
        mask = (
            (df['trip_date'] == (trip_date or today)) &
            (df['bus_id'] == bus_id) &
            (df['route_id'] == route_id)
        )
        if mask.any():
            idx = df[mask].index[0]
            df.at[idx, 'end_time'] = now
            if driver_id:
                df.at[idx, 'driver_id'] = driver_id
    
    elif action == 'crowd_report':
        mask = (
            (df['trip_date'] == (trip_date or today)) &
            (df['bus_id'] == bus_id) &
            (df['route_id'] == route_id)
        )
        if mask.any():
            idx = df[mask].index[0]
            if crowd_lev:
                df.at[idx, 'crowd_lev'] = crowd_lev
    
    elif action == 'issue_report':
        mask = (
            (df['trip_date'] == (trip_date or today)) &
            (df['bus_id'] == bus_id) &
            (df['route_id'] == route_id)
        )
        if mask.any():
            idx = df[mask].index[0]
            if emergency:
                df.at[idx, 'emergency'] = emergency
    
    elif stop_id:  # Update specific stop time
        mask = (
            (df['trip_date'] == (trip_date or today)) &
            (df['bus_id'] == bus_id) &
            (df['route_id'] == route_id)
        )
        if mask.any():
            idx = df[mask].index[0]
            if stop_id in df.columns:
                if pd.isna(df.at[idx, stop_id]) or str(df.at[idx, stop_id]).strip() == '':
                    df.at[idx, stop_id] = now

    try:
        df.to_csv(CSV_FILE, index=False)
    except PermissionError:
        return jsonify({'success': False, 'error': 'Cannot write to CSV file. Close the file if open in another application.'}), 500

    return jsonify({'success': True, 'timestamp': now, 'action': action})

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/get_bus_data', methods=['GET'])
def get_bus_data():
    # Load CSV and return current bus data
    if os.path.exists(CSV_FILE):
        df = pd.read_csv(CSV_FILE)
        df = df.fillna('')  # Replace NaN with empty string to avoid JSON issues
        # Convert to JSON-friendly format
        data = df.to_dict('records')
        return jsonify({'success': True, 'data': data})
    else:
        return jsonify({'success': False, 'error': 'CSV not found'}), 404

if __name__ == '__main__':
    app.run(debug=True)
