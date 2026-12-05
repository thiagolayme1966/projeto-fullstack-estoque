from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Lista em memória apenas para a Semana 1 e 2 (na Semana 3 trocaremos por SQLite)
produtos = [
    {"id": 1, "nome": "Teclado Mecânico", "categoria": "Periféricos", "preco": 250.00, "quantidade": 8},
    {"id": 2, "nome": "Mouse Gamer", "categoria": "Periféricos", "preco": 140.00, "quantidade": 15}
]

@app.route("/produtos", methods=["GET"])
def listar_produtos():
    return jsonify(produtos), 200

@app.route("/produtos", methods=["POST"])
def adicionar_produto():
    dados = request.get_json()

    if not dados or not dados.get("nome"):
        return jsonify({"erro": "O nome do produto é obrigatório."}), 400

    novo_produto = {
        "id": len(produtos) + 1,
        "nome": dados["nome"],
        "categoria": dados.get("categoria", "Geral"),
        "preco": float(dados.get("preco", 0)),
        "quantidade": int(dados.get("quantidade", 0))
    }

    produtos.append(novo_produto)
    return jsonify(novo_produto), 201

if __name__ == "__main__":
    app.run(debug=True, port=5000)