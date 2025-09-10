import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Clock, Users, MapPin, Plus, Edit, Trash2, Video } from 'lucide-react'
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isToday } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const initialReunioes = [
  {
    id: 1,
    titulo: 'Reunião com Têxtil Moderna',
    data: '2024-02-15',
    horario: '14:00',
    duracao: 60,
    tipo: 'Presencial',
    participantes: ['Maria Santos', 'João Silva'],
    local: 'Sala de Reuniões A',
    status: 'Agendada',
    descricao: 'Discussão sobre nova coleção de tecidos',
    fornecedor: 'Têxtil Moderna Ltda'
  },
  {
    id: 2,
    titulo: 'Apresentação Coleção Verão',
    data: '2024-02-16',
    horario: '10:30',
    duracao: 90,
    tipo: 'Online',
    participantes: ['Ana Costa', 'Carlos Lima', 'Maria Santos'],
    local: 'Google Meet',
    status: 'Agendada',
    descricao: 'Apresentação da nova coleção para fornecedores',
    fornecedor: 'Múltiplos'
  },
  {
    id: 3,
    titulo: 'Negociação Preços',
    data: '2024-02-14',
    horario: '16:00',
    duracao: 45,
    tipo: 'Presencial',
    participantes: ['João Silva'],
    local: 'Escritório do Fornecedor',
    status: 'Concluída',
    descricao: 'Negociação de preços para próximo trimestre',
    fornecedor: 'Confecções Alpha'
  },
  {
    id: 4,
    titulo: 'Avaliação Qualidade',
    data: '2024-02-17',
    horario: '09:00',
    duracao: 120,
    tipo: 'Presencial',
    participantes: ['Ana Costa', 'Maria Santos'],
    local: 'Fábrica do Fornecedor',
    status: 'Agendada',
    descricao: 'Visita técnica para avaliação de qualidade',
    fornecedor: 'Estamparia Digital'
  }
]

const tipoOptions = ['Todos', 'Presencial', 'Online', 'Híbrido']
const statusOptions = ['Todos', 'Agendada', 'Concluída', 'Cancelada', 'Reagendada']

const getStatusColor = (status) => {
  switch (status) {
    case 'Agendada': return 'bg-blue-100 text-blue-800'
    case 'Concluída': return 'bg-green-100 text-green-800'
    case 'Cancelada': return 'bg-red-100 text-red-800'
    case 'Reagendada': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getTipoIcon = (tipo) => {
  switch (tipo) {
    case 'Online': return <Video className="h-4 w-4" />
    case 'Presencial': return <MapPin className="h-4 w-4" />
    default: return <Calendar className="h-4 w-4" />
  }
}

export default function Reunioes() {
  const [reunioes, setReunioes] = useState(initialReunioes)
  const [dataAtual, setDataAtual] = useState(new Date())
  const [filtros, setFiltros] = useState({
    tipo: 'Todos',
    status: 'Todos'
  })
  const [visualizacao, setVisualizacao] = useState('agenda') // 'agenda' ou 'calendario'

  const reunioesFiltradas = reunioes.filter(reuniao => {
    const matchTipo = filtros.tipo === 'Todos' || reuniao.tipo === filtros.tipo
    const matchStatus = filtros.status === 'Todos' || reuniao.status === filtros.status
    return matchTipo && matchStatus
  })

  const reunioesHoje = reunioes.filter(reuniao => 
    isSameDay(new Date(reuniao.data), new Date())
  )

  const proximasReunioes = reunioes
    .filter(reuniao => new Date(reuniao.data) >= new Date() && reuniao.status === 'Agendada')
    .sort((a, b) => new Date(a.data) - new Date(b.data))
    .slice(0, 5)

  const adicionarReuniao = () => {
    const novaReuniao = {
      id: Date.now(),
      titulo: 'Nova Reunião',
      data: format(new Date(), 'yyyy-MM-dd'),
      horario: '14:00',
      duracao: 60,
      tipo: 'Presencial',
      participantes: ['Usuário'],
      local: 'A definir',
      status: 'Agendada',
      descricao: 'Descrição da reunião',
      fornecedor: 'A definir'
    }
    setReunioes([...reunioes, novaReuniao])
  }

  const removerReuniao = (id) => {
    setReunioes(reunioes.filter(r => r.id !== id))
  }

  // Gerar dias da semana para o calendário
  const inicioSemana = startOfWeek(dataAtual, { locale: ptBR })
  const fimSemana = endOfWeek(dataAtual, { locale: ptBR })
  const diasSemana = eachDayOfInterval({ start: inicioSemana, end: fimSemana })

  const reunioesPorDia = (dia) => {
    return reunioes.filter(reuniao => isSameDay(new Date(reuniao.data), dia))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Reuniões</h1>
        <div className="flex space-x-2">
          <Button
            variant={visualizacao === 'agenda' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('agenda')}
          >
            Agenda
          </Button>
          <Button
            variant={visualizacao === 'calendario' ? 'default' : 'outline'}
            onClick={() => setVisualizacao('calendario')}
          >
            Calendário
          </Button>
          <Button onClick={adicionarReuniao}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Reunião
          </Button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{reunioes.length}</div>
            <div className="text-sm text-muted-foreground">Total de Reuniões</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{reunioesHoje.length}</div>
            <div className="text-sm text-muted-foreground">Reuniões Hoje</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {reunioes.filter(r => r.status === 'Agendada').length}
            </div>
            <div className="text-sm text-muted-foreground">Agendadas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {reunioes.filter(r => r.tipo === 'Online').length}
            </div>
            <div className="text-sm text-muted-foreground">Online</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>
        </CardContent>
      </Card>

      {visualizacao === 'agenda' ? (
        /* Visualização em Agenda */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Lista de Reuniões ({reunioesFiltradas.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reunioesFiltradas.map((reuniao) => (
                    <div key={reuniao.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{reuniao.titulo}</h3>
                            <Badge className={getStatusColor(reuniao.status)}>
                              {reuniao.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              {format(new Date(reuniao.data), 'dd/MM/yyyy', { locale: ptBR })}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              {reuniao.horario} ({reuniao.duracao}min)
                            </div>
                            <div className="flex items-center">
                              {getTipoIcon(reuniao.tipo)}
                              <span className="ml-2">{reuniao.local}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              {reuniao.participantes.length} participante(s)
                            </div>
                          </div>
                          
                          <p className="text-sm mt-2">{reuniao.descricao}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            <strong>Fornecedor:</strong> {reuniao.fornecedor}
                          </p>
                        </div>
                        
                        <div className="flex space-x-2 ml-4">
                          <Button variant="outline" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => removerReuniao(reuniao.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Próximas Reuniões</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {proximasReunioes.map((reuniao) => (
                    <div key={reuniao.id} className="border-l-4 border-blue-500 pl-3">
                      <div className="font-medium text-sm">{reuniao.titulo}</div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(reuniao.data), 'dd/MM', { locale: ptBR })} às {reuniao.horario}
                      </div>
                      <div className="text-xs text-muted-foreground">{reuniao.fornecedor}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        /* Visualização em Calendário */
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Calendário Semanal</span>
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
                const reunioesDia = reunioesPorDia(dia)
                return (
                  <div key={dia.toISOString()} className="border rounded-lg p-2 min-h-[120px]">
                    <div className={`text-sm font-medium mb-2 ${isToday(dia) ? 'text-blue-600' : ''}`}>
                      {format(dia, 'EEE dd/MM', { locale: ptBR })}
                    </div>
                    <div className="space-y-1">
                      {reunioesDia.map((reuniao) => (
                        <div 
                          key={reuniao.id} 
                          className="text-xs p-1 bg-blue-100 text-blue-800 rounded truncate"
                          title={reuniao.titulo}
                        >
                          {reuniao.horario} - {reuniao.titulo}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

