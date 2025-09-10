import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Calendar, Clock, Package, Truck, Search, Filter, Plus, CheckCircle } from 'lucide-react'
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const initialChegadas = [
  {
    id: 1,
    pedido: 'PED-2024-001',
    fornecedor: 'Têxtil Moderna Ltda',
    descricao: 'Vestidos Florais - Lote 1',
    dataEsperada: '2024-02-15',
    dataChegada: '2024-02-14',
    status: 'Chegou',
    quantidade: 200,
    observacoes: 'Chegou 1 dia antes do previsto',
    responsavelRecebimento: 'João Silva'
  },
  {
    id: 2,
    pedido: 'PED-2024-002',
    fornecedor: 'Confecções Alpha',
    descricao: 'Blusas Básicas Premium',
    dataEsperada: '2024-02-16',
    dataChegada: null,
    status: 'Aguardando',
    quantidade: 150,
    observacoes: 'Previsão confirmada pelo fornecedor',
    responsavelRecebimento: null
  },
  {
    id: 3,
    pedido: 'PED-2024-003',
    fornecedor: 'Estamparia Digital',
    descricao: 'Serviços de Estamparia',
    dataEsperada: '2024-02-18',
    dataChegada: '2024-02-20',
    status: 'Chegou',
    quantidade: 300,
    observacoes: 'Atraso de 2 dias devido ao clima',
    responsavelRecebimento: 'Maria Santos'
  },
  {
    id: 4,
    pedido: 'PED-2024-004',
    fornecedor: 'Aviamentos Premium',
    descricao: 'Saias Midi Plissadas',
    dataEsperada: '2024-02-17',
    dataChegada: null,
    status: 'Atrasado',
    quantidade: 80,
    observacoes: 'Fornecedor reportou problema na produção',
    responsavelRecebimento: null
  },
  {
    id: 5,
    pedido: 'PED-2024-005',
    fornecedor: 'Têxtil Moderna Ltda',
    descricao: 'Vestidos Florais - Lote 2',
    dataEsperada: '2024-02-19',
    dataChegada: null,
    status: 'Aguardando',
    quantidade: 180,
    observacoes: 'Segundo lote da coleção',
    responsavelRecebimento: null
  }
]

const statusOptions = ['Todos', 'Aguardando', 'Chegou', 'Atrasado']

const getStatusColor = (status) => {
  switch (status) {
    case 'Chegou': return 'bg-green-100 text-green-800'
    case 'Atrasado': return 'bg-red-100 text-red-800'
    case 'Aguardando': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getStatusIcon = (status) => {
  switch (status) {
    case 'Chegou': return <CheckCircle className="h-4 w-4 text-green-600" />
    case 'Atrasado': return <Clock className="h-4 w-4 text-red-600" />
    case 'Aguardando': return <Truck className="h-4 w-4 text-yellow-600" />
    default: return <Package className="h-4 w-4 text-gray-600" />
  }
}

export default function Chegou() {
  const [chegadas, setChegadas] = useState(initialChegadas)
  const [dataAtual, setDataAtual] = useState(new Date())
  const [filtros, setFiltros] = useState({
    busca: '',
    status: 'Todos'
  })
  const [visualizacao, setVisualizacao] = useState('lista') // 'lista' ou 'calendario'

  const chegadasFiltradas = chegadas.filter(chegada => {
    const matchBusca = chegada.pedido.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      chegada.fornecedor.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      chegada.descricao.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchStatus = filtros.status === 'Todos' || chegada.status === filtros.status

    return matchBusca && matchStatus
  })

  const marcarComoChegou = (id) => {
    setChegadas(chegadas.map(chegada => 
      chegada.id === id 
        ? { 
            ...chegada, 
            status: 'Chegou', 
            dataChegada: new Date().toISOString().split('T')[0],
            responsavelRecebimento: 'Usuário Atual'
          }
        : chegada
    ))
  }

  const adicionarChegada = () => {
    const novaChegada = {
      id: Date.now(),
      pedido: `PED-2024-${String(chegadas.length + 1).padStart(3, '0')}`,
      fornecedor: 'Novo Fornecedor',
      descricao: 'Descrição do pedido',
      dataEsperada: new Date().toISOString().split('T')[0],
      dataChegada: null,
      status: 'Aguardando',
      quantidade: 0,
      observacoes: '',
      responsavelRecebimento: null
    }
    setChegadas([...chegadas, novaChegada])
  }

  // Gerar dias da semana para o calendário
  const inicioSemana = startOfWeek(dataAtual, { locale: ptBR })
  const fimSemana = endOfWeek(dataAtual, { locale: ptBR })
  const diasSemana = eachDayOfInterval({ start: inicioSemana, end: fimSemana })

  const chegadasPorDia = (dia) => {
    return chegadas.filter(chegada => {
      const dataEsperada = chegada.dataEsperada && isSameDay(new Date(chegada.dataEsperada), dia)
      const dataChegada = chegada.dataChegada && isSameDay(new Date(chegada.dataChegada), dia)
      return dataEsperada || dataChegada
    })
  }

  const totalChegadas = chegadas.length
  const chegaram = chegadas.filter(c => c.status === 'Chegou').length
  const aguardando = chegadas.filter(c => c.status === 'Aguardando').length
  const atrasados = chegadas.filter(c => c.status === 'Atrasado').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Chegadas</h1>
        <div className="flex space-x-2">
          <Button
            variant={visualizacao === 'lista' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('lista')}
          >
            Lista
          </Button>
          <Button
            variant={visualizacao === 'calendario' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('calendario')}
          >
            Calendário
          </Button>
          <Button onClick={adicionarChegada}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Chegada
          </Button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{totalChegadas}</div>
                <div className="text-sm text-muted-foreground">Total de Pedidos</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-600">{chegaram}</div>
                <div className="text-sm text-muted-foreground">Chegaram</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Truck className="h-6 w-6 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold text-yellow-600">{aguardando}</div>
                <div className="text-sm text-muted-foreground">Aguardando</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-6 w-6 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-red-600">{atrasados}</div>
                <div className="text-sm text-muted-foreground">Atrasados</div>
              </div>
            </div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar chegadas..."
                value={filtros.busca}
                onChange={(e) => setFiltros({...filtros, busca: e.target.value})}
                className="pl-10"
              />
            </div>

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

      {visualizacao === 'lista' ? (
        /* Visualização em Lista */
        <Card>
          <CardHeader>
            <CardTitle>Lista de Chegadas ({chegadasFiltradas.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pedido</TableHead>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead>Data Esperada</TableHead>
                    <TableHead>Data Chegada</TableHead>
                    <TableHead>Quantidade</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {chegadasFiltradas.map((chegada) => (
                    <TableRow key={chegada.id}>
                      <TableCell className="font-medium">{chegada.pedido}</TableCell>
                      <TableCell>{chegada.fornecedor}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{chegada.descricao}</div>
                          {chegada.observacoes && (
                            <div className="text-sm text-muted-foreground">{chegada.observacoes}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(chegada.dataEsperada).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell>
                        {chegada.dataChegada ? (
                          <div>
                            <div>{new Date(chegada.dataChegada).toLocaleDateString('pt-BR')}</div>
                            {chegada.responsavelRecebimento && (
                              <div className="text-sm text-muted-foreground">
                                por {chegada.responsavelRecebimento}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center">{chegada.quantidade}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(chegada.status)}
                          <Badge className={getStatusColor(chegada.status)}>
                            {chegada.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        {chegada.status !== 'Chegou' && (
                          <Button 
                            size="sm"
                            onClick={() => marcarComoChegou(chegada.id)}
                          >
                            Marcar como Chegou
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Visualização em Calendário */
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Calendário de Chegadas</span>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setDataAtual(addDays(dataAtual, -7))}
                >
                  ← Semana Anterior
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setDataAtual(new Date())}
                >
                  Hoje
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setDataAtual(addDays(dataAtual, 7))}
                >
                  Próxima Semana →
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {diasSemana.map((dia) => {
                const chegadasDia = chegadasPorDia(dia)
                return (
                  <div key={dia.toISOString()} className="border rounded-lg p-2 min-h-[120px]">
                    <div className={`text-sm font-medium mb-2 ${isToday(dia) ? 'text-blue-600' : ''}`}>
                      {format(dia, 'EEE dd/MM', { locale: ptBR })}
                    </div>
                    <div className="space-y-1">
                      {chegadasDia.map((chegada) => {
                        const isDataEsperada = isSameDay(new Date(chegada.dataEsperada), dia)
                        const isDataChegada = chegada.dataChegada && isSameDay(new Date(chegada.dataChegada), dia)
                        
                        return (
                          <div 
                            key={chegada.id} 
                            className={`text-xs p-1 rounded truncate ${
                              isDataChegada 
                                ? 'bg-green-100 text-green-800' 
                                : isDataEsperada 
                                  ? 'bg-yellow-100 text-yellow-800' 
                                  : 'bg-gray-100 text-gray-800'
                            }`}
                            title={`${chegada.pedido} - ${chegada.descricao}`}
                          >
                            {isDataChegada ? '✓ ' : '📦 '}{chegada.pedido}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
            
            <div className="mt-4 flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-100 border border-yellow-300 rounded"></div>
                <span>Data Esperada</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
                <span>Chegou</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

