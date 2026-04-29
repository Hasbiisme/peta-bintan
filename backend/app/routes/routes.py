from flask import Blueprint, render_template
from flask import jsonify
from flask import request
from flask import send_from_directory

main_bp = Blueprint('main', __name__)

@main_bp.route('/<path:path>')
def serve_react_routes(path):
    return send_from_directory('static/react', 'index.html')

@main_bp.route('/map')
def map_page():
    return render_template('map.html')

@main_bp.route('/places')
def get_places():
    data = [
        {
            "name": "Pantai Trikora",
            "lat": -0.9145,
            "lng": 104.4586,
            "image": "https://source.unsplash.com/400x200/?beach",
            "rating": 4.5
        },
        {
            "name": "Lagoi Bay",
            "lat": 1.1745,
            "lng": 104.1333,
            "image": "https://source.unsplash.com/400x200/?resort",
            "rating": 4.7
        }
    ]
    return jsonify(data)

@main_bp.route('/recommendation')
def recommendation():
    place = request.args.get('place')

    data = {
        "title": f"Itinerary dari {place}",
        "list": [
            f"Kunjungi {place}",
            "Makan di restoran lokal",
            "Menikmati sunset"
        ]
    }

    return jsonify(data)

@main_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    if data['email'] == "admin@gmail" and data['password'] == "123":
        return jsonify({"success": True})

    return jsonify({"success": False})


@main_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()

    # dummy save (nanti bisa DB)
    return jsonify({"success": True})