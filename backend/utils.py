from reportlab.pdfgen import canvas
from io import BytesIO
from flask import send_file

def generate_pdf(items):
    buffer = BytesIO()
    p = canvas.Canvas(buffer)
    p.drawString(100, 800, "Inventory Report")

    y = 770
    for item in items:
        line = f"{item.name} - Qty: {item.quantity} - Category: {item.category or 'N/A'}"
        p.drawString(100, y, line)
        y -= 20

    p.save()
    buffer.seek(0)
    return send_file(buffer, as_attachment=True, download_name='inventory.pdf', mimetype='application/pdf')