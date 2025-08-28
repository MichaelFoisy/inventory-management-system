from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, jwt_required, get_jwt_identity
from models import db, Item
from auth import auth_bp
from utils import generate_pdf

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///inventory.db'
app.config['JWT_SECRET_KEY'] = 'secret'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
JWTManager(app)
db.init_app(app)
app.register_blueprint(auth_bp)

# ✅ This is the correct way to use `before_first_request`
""" @app.before_first_request
def create_tables():
    db.create_all() """

@app.route('/items', methods=['GET'])
@jwt_required()
def get_items():
    items = Item.query.all()
   # return jsonify([item.to_dict() for item in items])
    return jsonify([{
       'id': i.id, 'name': i.name, 'quantity': i.quantity,
       'category': i.category, 'supplier': i.supplier
    } for i in items])

@app.route('/items', methods=['POST'])
@jwt_required()
def add_item():
      data = request.get_json()
      name = data.get('name')
      quantity = data.get('quantity')

      if not name or quantity is None:
        return jsonify({'msg': 'Name and quantity are required.'}), 400
      
      new_item = Item(
          name= name,
          quantity = int(quantity),
          category = data.get('category', ''),
          supplier = data.get('supplier', '')
      )
      db.session.add(new_item)
      db.session.commit()
      return jsonify(new_item.to_dict()), 201

@app.route('/items/<int:item_id>', methods=['PUT'])
@jwt_required()
def update_item(item_id):
    item = Item.query.get(item_id)
    if not item:
        return jsonify({'msg': 'Item not found'}), 404
    data = request.get_json()
    for key in ['name', 'quantity', 'category', 'supplier']:
        setattr(item, key, data.get(key, getattr(item, key)))
    db.session.commit()
    return jsonify({'msg': 'Item updated'})

@app.route('/items/<int:item_id>', methods=['DELETE'])
@jwt_required()
def delete_item(item_id):
    identity = get_jwt_identity()
    if identity['role'] != 'admin':
        return jsonify({'msg': 'Admin only'}), 403
    item = Item.query.get(item_id)
    if not item:
        return jsonify({'msg': 'Item not found'}), 404
    db.session.delete(item)
    db.session.commit()
    return jsonify({'msg': 'Item deleted'})

@app.route('/report', methods=['GET'])
@jwt_required()
def export_pdf():
    items = Item.query.all()
    return generate_pdf(items)

if __name__ == '__main__':
    app.run(debug=True)
    with app.app_context():
        db.create_all()




  
    #  data = request.get_json()
   # name = data.get('name')
  #  quantity = data.get('quantity')

 #   if not name or quantity is None:
#        return jsonify({'msg': 'Name and quantity are required.'}), 400

    #new_item = Item(
        #name=name,
       # quantity=int(quantity),
      #  category=data.get('category', ''),
     #   supplier=data.get('supplier', '')
    #)
    #db.session.add(new_item)
    #db.session.commit()
   # return jsonify(new_item.to_dict()), 201 
    
     
      
       
