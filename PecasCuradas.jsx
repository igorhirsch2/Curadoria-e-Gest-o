import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Filter, Edit, Trash2, Eye, Heart, Star } from 'lucide-react'

const initialPecas = [
  {
    id: 1,
    nome: 'Vestido Floral Verão',
    fornecedor: 'Têxtil Moderna Ltda',
    foto: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop',
    modelo: 'VF-2024-001',
    medidas: 'P, M, G, GG',
    acabamento: 'Costura francesa',
    valor: 89.90,
    categoria: 'Vestidos',
    status: 'Aprovado',
    estoque: 45,
    cores: ['Azul', 'Rosa', 'Branco'],
    material: '100% Algodão',
    descricao: 'Vestido floral com estampa exclusiva para coleção verão'
  },
  {
    id: 2,
    nome: 'Blusa Básica Premium',
    fornecedor: 'Confecções Alpha',
    foto: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=400&fit=crop',
    modelo: 'BB-2024-002',
    medidas: 'PP, P, M, G',
    acabamento: 'Overlock',
    valor: 45.50,
    categoria: 'Blusas',
    status: 'Em Análise',
    estoque: 120,
    cores: ['Preto', 'Branco', 'Cinza'],
    material: '95% Algodão, 5% Elastano',
    descricao: 'Blusa básica com caimento perfeito'
  },
  {
    id: 3,
    nome: 'Calça Jeans Skinny',
    fornecedor: 'Estamparia Digital',
    foto: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop',
    modelo: 'CJ-2024-003',
    medidas: '36, 38, 40, 42, 44',
    acabamento: 'Lavagem stone',
    valor: 129.90,
    categoria: 'Calças',
    status: 'Rejeitado',
    estoque: 0,
    cores: ['Azul escuro', 'Azul claro'],
    material: '98% Algodão, 2% Elastano',
    descricao: 'Calça jeans com modelagem skinny moderna'
  },
  {
    id: 4,
    nome: 'Saia Midi Plissada',
    fornecedor: 'Aviamentos Premium',
    foto: 'https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=300&h=400&fit=crop',
    modelo: 'SM-2024-004',
    medidas: 'P, M, G',
    acabamento: 'Plissado manual',
    valor: 75.00,
    categoria: 'Saias',
    status: 'Pendente',
    estoque: 30,
    cores: ['Preto', 'Marinho', 'Caramelo'],
    material: '100% Poliéster',
    descricao: 'Saia midi com plissado elegante'
  }
]

const categoriaOptions = ['Todas', 'Vestidos', 'Blusas', 'Calças', 'Saias', 'Acessórios']
const statusOptions = ['Todos', 'Pendente', 'Em Análise', 'Aprovado', 'Rejeitado']

const getStatusColor = (status) => {
  switch (status) {
    case 'Aprovado': return 'bg-green-100 text-green-800'
    case 'Rejeitado': return 'bg-red-100 text-red-800'
    case 'Em Análise': return 'bg-yellow-100 text-yellow-800'
    case 'Pendente': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const PecaCard = ({ peca, onEdit, onDelete }) => {
  const [favorito, setFavorito] = useState(false)

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={peca.foto} 
          alt={peca.nome}
          className="w-full h-48 object-cover"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
          onClick={() => setFavorito(!favorito)}
        >
          <Heart className={`h-4 w-4 ${favorito ? 'fill-red-500 text-red-500' : ''}`} />
        </Button>
        <Badge 
          className={`absolute top-2 left-2 ${getStatusColor(peca.status)}`}
        >
          {peca.status}
        </Badge>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">{peca.nome}</h3>
          <p className="text-sm text-muted-foreground">{peca.fornecedor}</p>
          
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="font-medium">Modelo:</span> {peca.modelo}
            </div>
            <div>
              <span className="font-medium">Categoria:</span> {peca.categoria}
            </div>
            <div>
              <span className="font-medium">Material:</span> {peca.material}
            </div>
            <div>
              <span className="font-medium">Estoque:</span> {peca.estoque}
            </div>
          </div>
          
          <div className="text-sm">
            <span className="font-medium">Medidas:</span> {peca.medidas}
          </div>
          
          <div className="text-sm">
            <span className="font-medium">Cores:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {peca.cores.map((cor, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {cor}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="text-sm">
            <span className="font-medium">Acabamento:</span> {peca.acabamento}
          </div>
          
          <p className="text-sm text-muted-foreground">{peca.descricao}</p>
          
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="text-xl font-bold text-green-600">
              R$ {peca.valor.toFixed(2)}
            </div>
            <div className="flex space-x-1">
              <Button variant="outline" size="icon">
                <Eye className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => onEdit(peca.id)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => onDelete(peca.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function PecasCuradas() {
  const [pecas, setPecas] = useState(initialPecas)
  const [filtros, setFiltros] = useState({
    busca: '',
    categoria: 'Todas',
    status: 'Todos'
  })
  const [visualizacao, setVisualizacao] = useState('cards') // 'cards' ou 'kanban'

  const pecasFiltradas = pecas.filter(peca => {
    const matchBusca = peca.nome.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      peca.fornecedor.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      peca.modelo.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchCategoria = filtros.categoria === 'Todas' || peca.categoria === filtros.categoria
    const matchStatus = filtros.status === 'Todos' || peca.status === filtros.status

    return matchBusca && matchCategoria && matchStatus
  })

  const adicionarPeca = () => {
    const novaPeca = {
      id: Date.now(),
      nome: 'Nova Peça',
      fornecedor: 'Fornecedor',
      foto: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300&h=400&fit=crop',
      modelo: 'NP-2024-000',
      medidas: 'P, M, G',
      acabamento: 'Padrão',
      valor: 0.00,
      categoria: 'Blusas',
      status: 'Pendente',
      estoque: 0,
      cores: ['A definir'],
      material: 'A definir',
      descricao: 'Descrição da nova peça'
    }
    setPecas([...pecas, novaPeca])
  }

  const editarPeca = (id) => {
    console.log('Editar peça:', id)
  }

  const removerPeca = (id) => {
    setPecas(pecas.filter(p => p.id !== id))
  }

  const pecasPorStatus = {
    'Pendente': pecas.filter(p => p.status === 'Pendente'),
    'Em Análise': pecas.filter(p => p.status === 'Em Análise'),
    'Aprovado': pecas.filter(p => p.status === 'Aprovado'),
    'Rejeitado': pecas.filter(p => p.status === 'Rejeitado')
  }

  const valorTotal = pecas.reduce((acc, peca) => acc + (peca.valor * peca.estoque), 0)
  const estoqueTotal = pecas.reduce((acc, peca) => acc + peca.estoque, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Peças Curadas</h1>
        <div className="flex space-x-2">
          <Button
            variant={visualizacao === 'cards' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('cards')}
          >
            Cards
          </Button>
          <Button
            variant={visualizacao === 'kanban' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('kanban')}
          >
            Kanban
          </Button>
          <Button onClick={adicionarPeca}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Peça
          </Button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{pecas.length}</div>
            <div className="text-sm text-muted-foreground">Total de Peças</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {pecas.filter(p => p.status === 'Aprovado').length}
            </div>
            <div className="text-sm text-muted-foreground">Aprovadas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{estoqueTotal}</div>
            <div className="text-sm text-muted-foreground">Estoque Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">R$ {(valorTotal / 1000).toFixed(0)}k</div>
            <div className="text-sm text-muted-foreground">Valor em Estoque</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar peças..."
                value={filtros.busca}
                onChange={(e) => setFiltros({...filtros, busca: e.target.value})}
                className="pl-10"
              />
            </div>
            
            <Select value={filtros.categoria} onValueChange={(value) => setFiltros({...filtros, categoria: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                {categoriaOptions.map(categoria => (
                  <SelectItem key={categoria} value={categoria}>{categoria}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filtros.status} onValueChange={(value) => setFiltros({...filtros, status: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map(status => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {visualizacao === 'cards' ? (
        /* Visualização em Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pecasFiltradas.map((peca) => (
            <PecaCard
              key={peca.id}
              peca={peca}
              onEdit={editarPeca}
              onDelete={removerPeca}
            />
          ))}
        </div>
      ) : (
        /* Visualização em Kanban */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {Object.entries(pecasPorStatus).map(([status, pecasStatus]) => (
            <Card key={status}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{status}</span>
                  <Badge variant="outline">{pecasStatus.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pecasStatus.map((peca) => (
                    <div key={peca.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                      <img 
                        src={peca.foto} 
                        alt={peca.nome}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                      <h4 className="font-medium text-sm">{peca.nome}</h4>
                      <p className="text-xs text-muted-foreground">{peca.fornecedor}</p>
                      <p className="text-sm font-bold text-green-600 mt-1">
                        R$ {peca.valor.toFixed(2)}
                      </p>
                      <div className="flex justify-between mt-2">
                        <Button variant="outline" size="sm" onClick={() => editarPeca(peca.id)}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => removerPeca(peca.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

