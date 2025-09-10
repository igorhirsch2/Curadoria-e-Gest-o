import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.database import db
from src.models.user import User
from src.models.fornecedor import Fornecedor
from src.models.demanda import Demanda
from src.routes.user import user_bp
from src.routes.fornecedor import fornecedor_bp
from src.routes.demanda import demanda_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Enable CORS for all routes
CORS(app)

app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(fornecedor_bp, url_prefix='/api')
app.register_blueprint(demanda_bp, url_prefix='/api')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

with app.app_context():
    db.create_all()
    
    # Seed data for demonstration
    if Fornecedor.query.count() == 0:
        from datetime import date
        fornecedores_seed = [
            Fornecedor(
                nome='Têxtil Moderna Ltda',
                categoria='Tecidos',
                contato='Maria Santos',
                telefone='(11) 99999-1234',
                email='maria@textilmoderna.com.br',
                endereco='São Paulo, SP',
                status='Ativo',
                avaliacao=4.8,
                pedidos_total=45,
                valor_total=125000.0,
                ultimo_pedido=date(2024, 1, 15),
                observacoes='Fornecedor premium com excelente qualidade'
            ),
            Fornecedor(
                nome='Confecções Alpha',
                categoria='Confecção',
                contato='João Silva',
                telefone='(11) 88888-5678',
                email='joao@alpha.com.br',
                endereco='Rio de Janeiro, RJ',
                status='Ativo',
                avaliacao=4.2,
                pedidos_total=32,
                valor_total=89000.0,
                ultimo_pedido=date(2024, 1, 20),
                observacoes='Bom custo-benefício'
            )
        ]
        
        for fornecedor in fornecedores_seed:
            db.session.add(fornecedor)
        
        db.session.commit()

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
            return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

