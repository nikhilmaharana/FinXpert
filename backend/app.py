from flask import Flask, request, jsonify, send_from_directory, session
from flask_cors import CORS
from chatbot import realtime_chatbot  # Import the chatbot function
import os
import sys

# Add the current directory to path to ensure imports work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from models import db, User
from routes.market_insights import market_insights  # Import market insights blueprint

app = Flask(__name__, static_folder='../frontend')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///finxpert.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev_key_for_finxpert')

CORS(app)  # Enable Cross-Origin Resource Sharing for your frontend
db.init_app(app)

# Create the database tables
with app.app_context():
    db.create_all()

# Register blueprints
app.register_blueprint(market_insights)

@app.route("/auth/signup", methods=["POST"])
def signup():
    data = request.get_json()
    
    # Check if required fields are present
    if not all(key in data for key in ['fullname', 'email', 'userid', 'password']):
        return jsonify({"error": "Missing required fields"}), 400
    
    # Check if email or userid already exists
    existing_user = User.query.filter(
        (User.email == data['email']) | (User.userid == data['userid'])
    ).first()
    
    if existing_user:
        if existing_user.email == data['email']:
            return jsonify({"error": "Email already registered"}), 400
        else:
            return jsonify({"error": "User ID already taken"}), 400
    
    # Create new user
    new_user = User(
        fullname=data['fullname'],
        email=data['email'],
        userid=data['userid']
    )
    new_user.set_password(data['password'])
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"message": "User registered successfully", "user": new_user.to_dict()}), 201

@app.route("/auth/login", methods=["POST"])
def login():
    data = request.get_json()
    
    # Check if required fields are present
    if not all(key in data for key in ['userid', 'password']):
        return jsonify({"error": "Missing required fields"}), 400
    
    # Find user by userid
    user = User.query.filter_by(userid=data['userid']).first()
    
    # Verify user and password
    if not user or not user.check_password(data['password']):
        return jsonify({"error": "Invalid credentials"}), 401
    
    # Set user in session
    session['user_id'] = user.id
    
    return jsonify({"message": "Login successful", "user": user.to_dict()}), 200

@app.route("/auth/logout", methods=["POST"])
def logout():
    session.pop('user_id', None)
    return jsonify({"message": "Logged out successfully"}), 200

@app.route("/auth/user", methods=["GET"])
def get_user():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({"error": "Not authenticated"}), 401
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    return jsonify({"user": user.to_dict()}), 200

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    if not data or "query" not in data:
        return jsonify({"error": "Query not provided"}), 400
    query = data["query"]
    response = realtime_chatbot(query)
    return jsonify(response)

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(app.static_folder, path)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
