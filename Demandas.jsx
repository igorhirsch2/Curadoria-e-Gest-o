import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react'

const initialDemandas = [
  {
    id: 1,
    titulo: 'Coleção Verão 2024',
    tipo: 'Coleção nova',
    prioridade: 'Alta',
    status: 'Em andamento',
    dataInicio: '2024-01-15',
    dataLimite: '2024-03-30',
    responsavel: 'Maria Silva',
    tags: ['verão', 'casual', 'sustentável'],
    descricao: 'Nova coleção focada em peças casuais para o verão'
  },
  {
    id: 2,
    titulo: 'Reposição Básicos',
    tipo: 'Reposição',
    prioridade: 'Média',
    status: 'Pendente',
    dataInicio: '2024-02-01',
    dataLimite: '2024-02-28',
    responsavel: 'João Santos',
    tags: ['básicos', 'estoque', 'urgente'],
    descricao: 'Reposição de itens básicos em falta no estoque'
  },
  {
    id: 3,
    titulo: 'Aposta Inverno',
    tipo: 'Aposta',
    prioridade: 'Alta',
    status: 'Planejamento',
    dataInicio: '2024-03-01',
    dataLimite: '2024-05-15',
    responsavel: 'Ana Costa',
    tags: ['inverno', 'premium', 'inovação'],
    descricao: 'Linha premium para o inverno com foco em inovação'
  },
  {
    id: 4,
    titulo: 'Peças Pontuais',
    tipo: 'Pontual',
    prioridade: 'Baixa',
    status: 'Concluído',
    dataInicio: '2024-01-10',
    dataLimite: '2024-01-31',
    responsavel: 'Carlos Lima',
    tags: ['especial', 'limitado'],
    descricao: 'Peças especiais para eventos pontuais'
  }
]

const tipoOptions = ['Todos', 'Coleção nova', 'Aposta', 'Pontual', 'Reposição']
const statusOptions = ['Todos', 'Planejamento', 'Em andamento', 'Pendente', 'Concluído']
const prioridadeOptions = ['Todos', 'Alta', 'Média', 'Baixa']

const getStatusColor = (status) => {
  switch (status) {
    case 'Concluído': return 'bg-green-100 text-green-800'
    case 'Em andamento': return 'bg-blue-100 text-blue-800'
    case 'Pendente': return 'bg-yellow-100 text-yellow-800'
    case 'Planejamento': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getPrioridadeColor = (prioridade) => {
  switch (prioridade) {
    case 'Alta': return 'bg-red-100 text-red-800'
    case 'Média': return 'bg-yellow-100 text-yellow-800'
    case 'Baixa': return 'bg-green-100 text-green-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export default function Demandas() {
  const [demandas, setDemandas] = useState(initialDemandas)
  const [filtros, setFiltros] = useState({
    busca: '',
    tipo: 'Todos',
    status: 'Todos',
    prioridade: 'Todos'
  })

  const demandasFiltradas = demandas.filter(demanda => {
    const matchBusca = demanda.titulo.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      demanda.responsavel.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      demanda.tags.some(tag => tag.toLowerCase().includes(filtros.busca.toLowerCase()))
    
    const matchTipo = filtros.tipo === 'Todos' || demanda.tipo === filtros.tipo
    const matchStatus = filtros.status === 'Todos' || demanda.status === filtros.status
    const matchPrioridade = filtros.prioridade === 'Todos' || demanda.prioridade === filtros.prioridade

    return matchBusca && matchTipo && matchStatus && matchPrioridade
  })

  const adicionarDemanda = () => {
    const novaDemanda = {
      id: Date.now(),
      titulo: 'Nova Demanda',
      tipo: 'Coleção nova',
      prioridade: 'Média',
      status: 'Planejamento',
      dataInicio: new Date().toISOString().split('T')[0],
      dataLimite: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      responsavel: 'Usuário',
      tags: ['nova'],
      descricao: 'Descrição da nova demanda'
    }
    setDemandas([...demandas, novaDemanda])
  }

  const removerDemanda = (id) => {
    setDemandas(demandas.filter(d => d.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Demandas</h1>
        <Button onClick={adicionarDemanda}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Demanda
        </Button>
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar demandas..."
                value={filtros.busca}
                onChange={(e) => setFiltros({...filtros, busca: e.target.value})}
                className="pl-10"
              />
            </div>
            
            <Select value={filtros.tipo} onValueChange={(value) => setFiltros({...filtros, tipo: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                {tipoOptions.map(tipo => (
                  <SelectItem key={tipo} value={tipo}>{tipo}</SelectItem>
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

            <Select value={filtros.prioridade} onValueChange={(value) => setFiltros({...filtros, prioridade: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Prioridade" />
              </SelectTrigger>
              <SelectContent>
                {prioridadeOptions.map(prioridade => (
                  <SelectItem key={prioridade} value={prioridade}>{prioridade}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Demandas */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Demandas ({demandasFiltradas.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Prioridade</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead>Data Limite</TableHead>
                  <TableHead>Tags</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {demandasFiltradas.map((demanda) => (
                  <TableRow key={demanda.id}>
                    <TableCell className="font-medium">
                      <div>
                        <div className="font-semibold">{demanda.titulo}</div>
                        <div className="text-sm text-muted-foreground">{demanda.descricao}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{demanda.tipo}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(demanda.status)}>
                        {demanda.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPrioridadeColor(demanda.prioridade)}>
                        {demanda.prioridade}
                      </Badge>
                    </TableCell>
                    <TableCell>{demanda.responsavel}</TableCell>
                    <TableCell>{new Date(demanda.dataLimite).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {demanda.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon"
                          onClick={() => removerDemanda(demanda.id)}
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

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{demandas.length}</div>
            <div className="text-sm text-muted-foreground">Total de Demandas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {demandas.filter(d => d.status === 'Em andamento').length}
            </div>
            <div className="text-sm text-muted-foreground">Em Andamento</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {demandas.filter(d => d.status === 'Pendente').length}
            </div>
            <div className="text-sm text-muted-foreground">Pendentes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {demandas.filter(d => d.status === 'Concluído').length}
            </div>
            <div className="text-sm text-muted-foreground">Concluídas</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

