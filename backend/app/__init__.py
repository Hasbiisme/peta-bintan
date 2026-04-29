from flask import Flask, send_from_directory, render_template, request, jsonify, session
import os

def create_app():
    app = Flask(
        __name__,
        static_folder="static",
        template_folder="templates"
    )

    app.secret_key = "secret123"  # buat session

    # 🔥 PATH REACT (AMAN)
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    REACT_BUILD_PATH = os.path.join(BASE_DIR, "../../frontend/build")

    # =====================
    # 🔐 LOGIN API
    # =====================
    @app.route('/login', methods=['POST'])
    def login():
        data = request.get_json()

        print("DATA MASUK:", data)

        if data.get('email', '').strip() == "admin@gmail" and data.get('password') == "123":
            session["user"] = data.get("email")  # simpan login
            return jsonify({"success": True})

        return jsonify({"success": False})

    # =====================
    # 🔍 CHECK AUTH
    # =====================
    @app.route('/check-auth')
    def check_auth():
        return jsonify({
            "logged_in": "user" in session
        })

    # =====================
    # 🗺️ MAP PAGE (FLASK)
    # =====================
    @app.route('/map')
    def map_page():
        return render_template("map.html")

    # =====================
    # ⚛️ REACT ENTRY
    # =====================
    @app.route('/')
    def serve_react():
        return send_from_directory(REACT_BUILD_PATH, 'index.html')

    # =====================
    # ⚛️ REACT STATIC FILES
    # =====================
    @app.route('/react/<path:path>')
    def serve_react_assets(path):
        return send_from_directory(REACT_BUILD_PATH, path)

    return app