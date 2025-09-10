from flask import Blueprint, request, jsonify
from src.models.demanda import db, Demanda
from datetime import datetime
import json

demanda_bp = Blueprint('demanda', __name__)

@demanda_bp.route('/demandas', methods=['GET'])
def get_demandas():
    try:
        demandas = Demanda.query.all()
        return jsonify([demanda.to_dict() for demanda in demandas])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@demanda_bp.route('/demandas/<int:demanda_id>', methods=['GET'])
def get_demanda(demanda_id):
    try:
        demanda = Demanda.query.get_or_404(demanda_id)
        return jsonify(demanda.to_dict())
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@demanda_bp.route('/demandas', methods=['POST'])
def create_demanda():
    try:
        data = request.get_json()
        
        demanda = Demanda(
            titulo=data['titulo'],
            tipo=data['tipo'],
            prioridade=data['prioridade'],
            status=data.get('status', 'Planejamento'),
            data_inicio=datetime.fromisoformat(data['data_inicio']),
            data_limite=datetime.fromisoformat(data['data_limite']),
            responsavel=data['responsavel'],
            tags=json.dumps(data.get('tags', [])),
            descricao=data.get('descricao', '')
        )
        
        db.session.add(demanda)
        db.session.commit()
        
        return jsonify(demanda.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@demanda_bp.route('/demandas/<int:demanda_id>', methods=['PUT'])
def update_demanda(demanda_id):
    try:
        demanda = Demanda.query.get_or_404(demanda_id)
        data = request.get_json()
        
        demanda.titulo = data.get('titulo', demanda.titulo)
        demanda.tipo = data.get('tipo', demanda.tipo)
        demanda.prioridade = data.get('prioridade', demanda.prioridade)
        demanda.status = data.get('status', demanda.status)
        if data.get('data_inicio'):
            demanda.data_inicio = datetime.fromisoformat(data['data_inicio'])
        if data.get('data_limite'):
            demanda.data_limite = datetime.fromisoformat(data['data_limite'])
        demanda.responsavel = data.get('responsavel', demanda.responsavel)
        if data.get('tags'):
            demanda.tags = json.dumps(data['tags'])
        demanda.descricao = data.get('descricao', demanda.descricao)
        
        db.session.commit()
        
        return jsonify(demanda.to_dict())
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@demanda_bp.route('/demandas/<int:demanda_id>', methods=['DELETE'])
def delete_demanda(demanda_id):
    try:
        demanda = Demanda.query.get_or_404(demanda_id)
        db.session.delete(demanda)
        db.session.commit()
        
        return jsonify({'message': 'Demanda deletada com sucesso'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

