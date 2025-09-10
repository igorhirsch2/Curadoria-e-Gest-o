from src.database import db
from datetime import datetime

class Fornecedor(db.Model):
    __tablename__ = 'fornecedores'
    
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(200), nullable=False)
    categoria = db.Column(db.String(100), nullable=False)
    contato = db.Column(db.String(100), nullable=False)
    telefone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    endereco = db.Column(db.String(200), nullable=False)
    status = db.Column(db.String(20), default='Ativo')
    avaliacao = db.Column(db.Float, default=0.0)
    pedidos_total = db.Column(db.Integer, default=0)
    valor_total = db.Column(db.Float, default=0.0)
    ultimo_pedido = db.Column(db.Date)
    observacoes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'nome': self.nome,
            'categoria': self.categoria,
            'contato': self.contato,
            'telefone': self.telefone,
            'email': self.email,
            'endereco': self.endereco,
            'status': self.status,
            'avaliacao': self.avaliacao,
            'pedidos_total': self.pedidos_total,
            'valor_total': self.valor_total,
            'ultimo_pedido': self.ultimo_pedido.isoformat() if self.ultimo_pedido else None,
            'observacoes': self.observacoes,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

