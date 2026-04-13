from flask import Flask, request, jsonify
from flask_cors import CORS
from secure_login import register_user, authenticate, load_users
import time

app = Flask(__name__)
CORS(app) # Allow cross-origin requests from the React frontend

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({"success": False, "message": "Missing credentials"}), 400
        
    success, message = register_user(username, password)
    return jsonify({"success": success, "message": message})

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({"success": False, "message": "Missing credentials"}), 400
        
    success, message = authenticate(username, password)
    
    # Optional delay padding to help frontend animations render properly
    if not success and "[LOCKED]" not in message:
        time.sleep(0.5)
        
    return jsonify({"success": success, "message": message})

@app.route('/api/check_user', methods=['POST'])
def check_user():
    """Endpoint for the brute force simulator to check if a target exists"""
    data = request.json
    username = data.get('username')
    
    users = load_users()
    if username in users:
        return jsonify({"exists": True})
    return jsonify({"exists": False})

@app.route('/api/wordlist', methods=['GET'])
def get_wordlist():
    """Provides the wordlist to the React frontend for the simulator"""
    try:
        with open('wordlist.txt', 'r') as f:
            words = [line.strip() for line in f.readlines()]
        return jsonify({"success": True, "words": words})
    except FileNotFoundError:
        return jsonify({"success": False, "message": "wordlist.txt not found"}), 404

if __name__ == '__main__':
    print("Starting Secure Login API Server on Port 5000...")
    app.run(debug=True, port=5000)
