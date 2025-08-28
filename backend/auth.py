from flask import Blueprint, request, jsonify
from models import db, User
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'msg': 'User already exists'}), 400
    user = User(
        username=data['username'],
        password=generate_password_hash(data['password']),
        role=data.get('role', 'staff')
    )
    db.session.add(user)
    db.session.commit()
    return jsonify({'msg': 'User created'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data['username']).first()
    if user and check_password_hash(user.password, data['password']):
        access_token = create_access_token(identity=str(user.id))  # or user.name
        return jsonify(access_token=access_token), 200
    
        #token = create_access_token(identity={'username': user.username, 'role': user.role})
        #return jsonify({'access_token': token}), 200
    return jsonify({'msg': "Invalid credentials"}), 401