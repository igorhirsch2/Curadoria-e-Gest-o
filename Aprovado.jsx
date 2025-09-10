import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CheckCircle, XCircle, Clock, Search, Filter, MessageSquare } from 'lucide-react'

const initialAprovacoes = [
  {
    id: 1,
    tipo: 'Orçamento',
    referencia: 'ORC-2024-001',
    descricao: 'Coleção Verão 2024 - Vestidos Florais',
    fornecedor: 'Têxtil Moderna Ltda',
    valor: 12500.00,
    status: 'Aprovado',
    dataSubmissao: '2024-01-15',
    dataAprovacao: '2024-01-16',
    aprovadoPor: 'Maria Silva',
    observacoes: 'Aprovado com desconto negociado'
  },
  {
    id: 2,
    tipo: 'Peça',
    referencia: 'VF-2024-001',
    descricao: 'Vestido Floral Verão',
    fornecedor: 'Têxtil Moderna Ltda',
    valor: 89.90,
    status: 'Pendente',
    dataSubmissao: '2024-01-20',
    dataAprovacao: null,
    aprovadoPor: null,
    observacoes: 'Aguardando análise do comitê'
  },
  {
    id: 3,
    tipo: 'Fornecedor',
    referencia: 'FORN-2024-005',
    descricao: 'Cadastro Novo Fornecedor - Aviamentos Premium',
    fornecedor: 'Aviamentos Premium',
    valor: null,
    status: 'Rejeitado',
    dataSubmissao: '2024-01-18',
    dataAprovacao: '2024-01-19',
    aprovadoPor: 'João Santos',
    observacoes: 'Documentação incompleta'
  },
  {
    id: 4,
    tipo: 'Demanda',
    referencia: 'DEM-2024-003',
    descricao: 'Aposta Inverno - Linha Premium',
    fornecedor: 'Múltiplos',
    valor: 45000.00,
    status: 'Aprovado',
    dataSubmissao: '2024-01-22',
    dataAprovacao: '2024-01-23',
    aprovadoPor: 'Ana Costa',
    observacoes: 'Aprovado para desenvolvimento'
  }
]

const tipoOptions = ['Todos', 'Orçamento', 'Peça', 'Fornecedor', 'Demanda']
const statusOptions = ['Todos', 'Pendente', 'Aprovado', 'Rejeitado']

const getStatusColor = (status) => {
  switch (status) {
    case 'Aprovado': return 'bg-green-100 text-green-800'
    case 'Rejeitado': return 'bg-red-100 text-red-800'
    case 'Pendente': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getStatusIcon = (status) => {
  switch (status) {
    case 'Aprovado': return <CheckCircle className="h-5 w-5 text-green-600" />
    case 'Rejeitado': return <XCircle className="h-5 w-5 text-red-600" />
    case 'Pendente': return <Clock className="h-5 w-5 text-yellow-600" />
    default: return <Clock className="h-5 w-5 text-gray-600" />
  }
}

export default function Aprovado() {
  const [aprovacoes, setAprovacoes] = useState(initialAprovacoes)
  const [filtros, setFiltros] = useState({
    busca: '',
    tipo: 'Todos',
    status: 'Todos'
  })
  const [aprovacaoSelecionada, setAprovacaoSelecionada] = useState(null)

  const aprovacoesFiltradas = aprovacoes.filter(aprovacao => {
    const matchBusca = aprovacao.referencia.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      aprovacao.descricao.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      aprovacao.fornecedor.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchTipo = filtros.tipo === 'Todos' || aprovacao.tipo === filtros.tipo
    const matchStatus = filtros.status === 'Todos' || aprovacao.status === filtros.status

    return matchBusca && matchTipo && matchStatus
  })

  const aprovar = (id) => {
    setAprovacoes(aprovacoes.map(aprovacao => 
      aprovacao.id === id 
        ? { 
            ...aprovacao, 
            status: 'Aprovado', 
            dataAprovacao: new Date().toISOString().split('T')[0],
            aprovadoPor: 'Usuário Atual'
          }
        : aprovacao
    ))
  }

  const rejeitar = (id) => {
    setAprovacoes(aprovacoes.map(aprovacao => 
      aprovacao.id === id 
        ? { 
            ...aprovacao, 
            status: 'Rejeitado', 
            dataAprovacao: new Date().toISOString().split('T')[0],
            aprovadoPor: 'Usuário Atual'
          }
        : aprovacao
    ))
  }

  const totalAprovacoes = aprovacoes.length
  const aprovadas = aprovacoes.filter(a => a.status === 'Aprovado').length
  const rejeitadas = aprovacoes.filter(a => a.status === 'Rejeitado').length
  const pendentes = aprovacoes.filter(a => a.status === 'Pendente').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Aprovações</h1>
        <div className="text-sm text-muted-foreground">
          Sistema de aprovação SIM/NÃO
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold">{totalAprovacoes}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-600">{aprovadas}</div>
                <div className="text-sm text-muted-foreground">Aprovadas</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-6 w-6 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-red-600">{rejeitadas}</div>
                <div className="text-sm text-muted-foreground">Rejeitadas</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-6 w-6 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold text-yellow-600">{pendentes}</div>
                <div className="text-sm text-muted-foreground">Pendentes</div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar aprovações..."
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
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Aprovações */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Aprovações ({aprovacoesFiltradas.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Referência</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Descrição</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Data Submissão</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aprovacoesFiltradas.map((aprovacao) => (
                      <TableRow 
                        key={aprovacao.id}
                        className={`cursor-pointer hover:bg-muted/50 ${
                          aprovacaoSelecionada?.id === aprovacao.id ? 'bg-muted' : ''
                        }`}
                        onClick={() => setAprovacaoSelecionada(aprovacao)}
                      >
                        <TableCell className="font-medium">{aprovacao.referencia}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{aprovacao.tipo}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{aprovacao.descricao}</div>
                            <div className="text-sm text-muted-foreground">{aprovacao.fornecedor}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {aprovacao.valor ? (
                            <span className="font-medium">
                              R$ {aprovacao.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(aprovacao.status)}
                            <Badge className={getStatusColor(aprovacao.status)}>
                              {aprovacao.status}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          {new Date(aprovacao.dataSubmissao).toLocaleDateString('pt-BR')}
                        </TableCell>
                        <TableCell>
                          {aprovacao.status === 'Pendente' && (
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                className="bg-green-600 hover:bg-green-700"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  aprovar(aprovacao.id)
                                }}
                              >
                                SIM
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  rejeitar(aprovacao.id)
                                }}
                              >
                                NÃO
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalhes da Aprovação */}
        <div>
          {aprovacaoSelecionada ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {getStatusIcon(aprovacaoSelecionada.status)}
                  <span>Detalhes da Aprovação</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{aprovacaoSelecionada.referencia}</h3>
                    <p className="text-muted-foreground">{aprovacaoSelecionada.descricao}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div>
                      <span className="font-medium">Tipo:</span>
                      <p><Badge variant="outline">{aprovacaoSelecionada.tipo}</Badge></p>
                    </div>
                    <div>
                      <span className="font-medium">Fornecedor:</span>
                      <p>{aprovacaoSelecionada.fornecedor}</p>
                    </div>
                    {aprovacaoSelecionada.valor && (
                      <div>
                        <span className="font-medium">Valor:</span>
                        <p className="font-bold text-green-600">
                          R$ {aprovacaoSelecionada.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    )}
                    <div>
                      <span className="font-medium">Status:</span>
                      <p>
                        <Badge className={getStatusColor(aprovacaoSelecionada.status)}>
                          {aprovacaoSelecionada.status}
                        </Badge>
                      </p>
                    </div>
                    <div>
                      <span className="font-medium">Data Submissão:</span>
                      <p>{new Date(aprovacaoSelecionada.dataSubmissao).toLocaleDateString('pt-BR')}</p>
                    </div>
                    {aprovacaoSelecionada.dataAprovacao && (
                      <div>
                        <span className="font-medium">Data Aprovação:</span>
                        <p>{new Date(aprovacaoSelecionada.dataAprovacao).toLocaleDateString('pt-BR')}</p>
                      </div>
                    )}
                    {aprovacaoSelecionada.aprovadoPor && (
                      <div>
                        <span className="font-medium">Aprovado por:</span>
                        <p>{aprovacaoSelecionada.aprovadoPor}</p>
                      </div>
                    )}
                  </div>

                  {aprovacaoSelecionada.observacoes && (
                    <div>
                      <span className="font-medium">Observações:</span>
                      <p className="text-sm bg-muted p-2 rounded">{aprovacaoSelecionada.observacoes}</p>
                    </div>
                  )}

                  {aprovacaoSelecionada.status === 'Pendente' && (
                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Decisão de Aprovação</h4>
                      <div className="flex space-x-2">
                        <Button 
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          onClick={() => aprovar(aprovacaoSelecionada.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          APROVAR (SIM)
                        </Button>
                        <Button 
                          className="flex-1" 
                          variant="destructive"
                          onClick={() => rejeitar(aprovacaoSelecionada.id)}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          REJEITAR (NÃO)
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <Button variant="outline" className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Adicionar Comentário
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Selecione uma aprovação para ver os detalhes
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

