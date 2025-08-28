from models import db, Item
from app import app

with app.app_context():
    items = Item.query.all()
    for item in items:
        print({
            'id': item.id,
            'name': item.name,
            'quantity': item.quantity,
            'category': item.category,
            'supplier': item.supplier
        })