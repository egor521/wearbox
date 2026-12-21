from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

PRODUCTS = [
    {"id": 1, "name": "Mystery Box Basic", "category": "Повседневный", "price": 3990, "old_price": 4990,
     "tag": "ХИТ", "description": "Подборка повседневной одежды-сюрприза на каждый день."},
    {"id": 2, "name": "Mystery Box Streetwear", "category": "Streetwear", "price": 5990, "old_price": 6990,
     "tag": "PREMIUM", "description": "Бокс с вещами в уличном стиле и актуальными силуэтами."},
    {"id": 3, "name": "Mystery Box Casual", "category": "Casual", "price": 4490, "old_price": None,
     "tag": "НОВИНКА", "description": "Универсальные вещи для повседневных образов."},
    {"id": 4, "name": "Mystery Box Vintage", "category": "Vintage", "price": 5490, "old_price": None,
     "tag": "LIMITED", "description": "Вещи с винтажным настроением и интересными деталями."},
    {"id": 5, "name": "Mystery Box Premium", "category": "Премиум", "price": 7990, "old_price": 8990,
     "tag": "PREMIUM", "description": "Более премиальная подборка одежды и аксессуаров."},
    {"id": 6, "name": "Mystery Box Duo", "category": "Наборы", "price": 7490, "old_price": None,
     "tag": "ВЫГОДНО", "description": "Несколько предметов одежды в одном большом сюрпризе."},
]

@app.route("/")
def index():
    return render_template("index.html", products=PRODUCTS)

@app.route("/api/products")
def products():
    return jsonify(PRODUCTS)

@app.route("/api/order", methods=["POST"])
def create_order():
    data = request.get_json(silent=True) or {}
    if not data.get("items") or not data.get("customer", {}).get("name") or not data.get("customer", {}).get("phone"):
        return jsonify({"ok": False, "message": "Заполните имя, телефон и добавьте товары."}), 400
    # Демоверсия: заказ не отправляется в платёжную систему и не сохраняется в базе.
    return jsonify({"ok": True, "message": "Демо-заказ оформлен! Для реальных заказов подключим базу данных и оплату."})

if __name__ == "__main__":
    app.run(debug=True)
