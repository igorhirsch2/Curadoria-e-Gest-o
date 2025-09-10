import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Filter, Edit, Trash2, Star, Phone, Mail, MapPin } from 'lucide-react'

const initialFornecedores = [
  {
    id: 1,
    nome: 'Têxtil Moderna Ltda',
    categoria: 'Tecidos',
    contato: 'Maria Santos',
    telefone: '(11) 99999-1234',
    email: 'maria@textilmoderna.com.br',
    endereco: 'São Paulo, SP',
    status: 'Ativo',
    avaliacao: 4.8,
    pedidosTotal: 45,
    valorTotal: 125000,
    ultimoPedido: '2024-01-15',
    observacoes: 'Fornecedor premium com excelente qualidade'
  },
  {
    id: 2,
    nome: 'Confecções Alpha',
    categoria: 'Confecção',
    contato: 'João Silva',
    telefone: '(11) 88888-5678',
    email: 'joao@alpha.com.br',
    endereco: 'Rio de Janeiro, RJ',
    status: 'Ativo',
    avaliacao: 4.2,
    pedidosTotal: 32,
    valorTotal: 89000,
    ultimoPedido: '2024-01-20',
    observacoes: 'Bom custo-benefício'
  },
  {
    id: 3,
    nome: 'Aviamentos Premium',
    categoria: 'Aviamentos',
    contato: 'Ana Costa',
    telefone: '(11) 77777-9012',
    email: 'ana@aviamentos.com.br',
    endereco: 'Belo Horizonte, MG',
    status: 'Inativo',
    avaliacao: 3.9,
    pedidosTotal: 18,
    valorTotal: 34000,
    ultimoPedido: '2023-12-10',
    observacoes: 'Problemas de prazo de entrega'
  },
  {
    id: 4,
    nome: 'Estamparia Digital',
    categoria: 'Estamparia',
    contato: 'Carlos Lima',
    telefone: '(11) 66666-3456',
    email: 'carlos@estamparia.com.br',
    endereco: 'Porto Alegre, RS',
    status: 'Ativo',
    avaliacao: 4.6,
    pedidosTotal: 28,
    valorTotal: 67000,
    ultimoPedido: '2024-01-25',
    observacoes: 'Especialista em estampas digitais'
  }
]

const categoriaOptions = ['Todos', 'Tecidos', 'Confecção', 'Aviamentos', 'Estamparia', 'Acessórios']
const statusOptions = ['Todos', 'Ativo', 'Inativo', 'Pendente']

const getStatusColor = (status) => {
  switch (status) {
    case 'Ativo': return 'bg-green-100 text-green-800'
    case 'Inativo': return 'bg-red-100 text-red-800'
    case 'Pendente': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const renderStars = (rating) => {
  return Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
    />
  ))
}

export default function Fornecedores() {
  const [fornecedores, setFornecedores] = useState(initialFornecedores)
  const [filtros, setFiltros] = useState({
    busca: '',
    categoria: 'Todos',
    status: 'Todos'
  })

  const fornecedoresFiltrados = fornecedores.filter(fornecedor => {
    const matchBusca = fornecedor.nome.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      fornecedor.contato.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      fornecedor.endereco.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchCategoria = filtros.categoria === 'Todos' || fornecedor.categoria === filtros.categoria
    const matchStatus = filtros.status === 'Todos' || fornecedor.status === filtros.status

    return matchBusca && matchCategoria && matchStatus
  })

  const adicionarFornecedor = () => {
    const novoFornecedor = {
      id: Date.now(),
      nome: 'Novo Fornecedor',
      categoria: 'Tecidos',
      contato: 'Contato',
      telefone: '(11) 00000-0000',
      email: 'contato@fornecedor.com.br',
      endereco: 'Cidade, Estado',
      status: 'Pendente',
      avaliacao: 0,
      pedidosTotal: 0,
      valorTotal: 0,
      ultimoPedido: new Date().toISOString().split('T')[0],
      observacoes: 'Novo fornecedor cadastrado'
    }
    setFornecedores([...fornecedores, novoFornecedor])
  }

  const removerFornecedor = (id) => {
    setFornecedores(fornecedores.filter(f => f.id !== id))
  }

  const totalAtivos = fornecedores.filter(f => f.status === 'Ativo').length
  const valorTotalGeral = fornecedores.reduce((acc, f) => acc + f.valorTotal, 0)
  const avaliacaoMedia = fornecedores.reduce((acc, f) => acc + f.avaliacao, 0) / fornecedores.length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Fornecedores</h1>
        <Button onClick={adicionarFornecedor}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Fornecedor
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{fornecedores.length}</div>
            <div className="text-sm text-muted-foreground">Total de Fornecedores</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{totalAtivos}</div>
            <div className="text-sm text-muted-foreground">Fornecedores Ativos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">R$ {(valorTotalGeral / 1000).toFixed(0)}k</div>
            <div className="text-sm text-muted-foreground">Valor Total Negociado</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold flex items-center">
              {avaliacaoMedia.toFixed(1)}
              <Star className="h-5 w-5 text-yellow-400 fill-current ml-1" />
            </div>
            <div className="text-sm text-muted-foreground">Avaliação Média</div>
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
                placeholder="Buscar fornecedores..."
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

      {/* Tabela de Fornecedores */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Fornecedores ({fornecedoresFiltrados.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Contato</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Avaliação</TableHead>
                  <TableHead>Pedidos</TableHead>
                  <TableHead>Valor Total</TableHead>
                  <TableHead>Último Pedido</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fornecedoresFiltrados.map((fornecedor) => (
                  <TableRow key={fornecedor.id}>
                    <TableCell>
                      <div>
                        <div className="font-semibold">{fornecedor.nome}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {fornecedor.endereco}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{fornecedor.categoria}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{fornecedor.contato}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {fornecedor.telefone}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {fornecedor.email}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(fornecedor.status)}>
                        {fornecedor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        {renderStars(fornecedor.avaliacao)}
                        <span className="text-sm ml-2">{fornecedor.avaliacao}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{fornecedor.pedidosTotal}</TableCell>
                    <TableCell>R$ {fornecedor.valorTotal.toLocaleString('pt-BR')}</TableCell>
                    <TableCell>{new Date(fornecedor.ultimoPedido).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => removerFornecedor(fornecedor.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

