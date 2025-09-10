import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Filter, Edit, Trash2, Calculator, FileText, Download } from 'lucide-react'

const initialOrcamentos = [
  {
    id: 1,
    numero: 'ORC-2024-001',
    fornecedor: 'Têxtil Moderna Ltda',
    descricao: 'Coleção Verão 2024 - Vestidos Florais',
    valor: 12500.00,
    prazoEntrega: 30,
    prazoPagamento: '30/60 dias',
    condicoesPagamento: 'Boleto bancário',
    status: 'Aprovado',
    dataOrcamento: '2024-01-15',
    dataValidade: '2024-02-15',
    observacoes: 'Desconto de 5% para pagamento à vista',
    itens: [
      { id: 1, produto: 'Vestido Floral P', quantidade: 50, valorUnitario: 45.00, valorTotal: 2250.00 },
      { id: 2, produto: 'Vestido Floral M', quantidade: 80, valorUnitario: 45.00, valorTotal: 3600.00 },
      { id: 3, produto: 'Vestido Floral G', quantidade: 70, valorUnitario: 45.00, valorTotal: 3150.00 },
    ]
  },
  {
    id: 2,
    numero: 'ORC-2024-002',
    fornecedor: 'Confecções Alpha',
    descricao: 'Linha Básica Premium',
    valor: 8900.00,
    prazoEntrega: 20,
    prazoPagamento: '30 dias',
    condicoesPagamento: 'PIX ou transferência',
    status: 'Pendente',
    dataOrcamento: '2024-01-20',
    dataValidade: '2024-02-20',
    observacoes: 'Frete incluso para pedidos acima de R$ 5.000',
    itens: [
      { id: 1, produto: 'Blusa Básica Branca', quantidade: 100, valorUnitario: 35.00, valorTotal: 3500.00 },
      { id: 2, produto: 'Blusa Básica Preta', quantidade: 100, valorUnitario: 35.00, valorTotal: 3500.00 },
      { id: 3, produto: 'Blusa Básica Cinza', quantidade: 50, valorUnitario: 38.00, valorTotal: 1900.00 },
    ]
  },
  {
    id: 3,
    numero: 'ORC-2024-003',
    fornecedor: 'Estamparia Digital',
    descricao: 'Serviços de Estamparia',
    valor: 3200.00,
    prazoEntrega: 15,
    prazoPagamento: '15 dias',
    condicoesPagamento: 'Cartão de crédito',
    status: 'Rejeitado',
    dataOrcamento: '2024-01-25',
    dataValidade: '2024-02-25',
    observacoes: 'Preço acima do orçamento disponível',
    itens: [
      { id: 1, produto: 'Estampa Digital - Lote 1', quantidade: 200, valorUnitario: 8.00, valorTotal: 1600.00 },
      { id: 2, produto: 'Estampa Digital - Lote 2', quantidade: 200, valorUnitario: 8.00, valorTotal: 1600.00 },
    ]
  }
]

const statusOptions = ['Todos', 'Pendente', 'Aprovado', 'Rejeitado', 'Expirado']

const getStatusColor = (status) => {
  switch (status) {
    case 'Aprovado': return 'bg-green-100 text-green-800'
    case 'Rejeitado': return 'bg-red-100 text-red-800'
    case 'Pendente': return 'bg-yellow-100 text-yellow-800'
    case 'Expirado': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export default function Orcamento() {
  const [orcamentos, setOrcamentos] = useState(initialOrcamentos)
  const [filtros, setFiltros] = useState({
    busca: '',
    status: 'Todos'
  })
  const [orcamentoSelecionado, setOrcamentoSelecionado] = useState(null)

  const orcamentosFiltrados = orcamentos.filter(orcamento => {
    const matchBusca = orcamento.numero.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      orcamento.fornecedor.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      orcamento.descricao.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchStatus = filtros.status === 'Todos' || orcamento.status === filtros.status

    return matchBusca && matchStatus
  })

  const adicionarOrcamento = () => {
    const novoOrcamento = {
      id: Date.now(),
      numero: `ORC-2024-${String(orcamentos.length + 1).padStart(3, '0')}`,
      fornecedor: 'Novo Fornecedor',
      descricao: 'Descrição do orçamento',
      valor: 0.00,
      prazoEntrega: 30,
      prazoPagamento: '30 dias',
      condicoesPagamento: 'A definir',
      status: 'Pendente',
      dataOrcamento: new Date().toISOString().split('T')[0],
      dataValidade: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      observacoes: '',
      itens: []
    }
    setOrcamentos([...orcamentos, novoOrcamento])
  }

  const removerOrcamento = (id) => {
    setOrcamentos(orcamentos.filter(o => o.id !== id))
    if (orcamentoSelecionado?.id === id) {
      setOrcamentoSelecionado(null)
    }
  }

  const valorTotal = orcamentos.reduce((acc, orc) => acc + orc.valor, 0)
  const orcamentosAprovados = orcamentos.filter(o => o.status === 'Aprovado').length
  const orcamentosPendentes = orcamentos.filter(o => o.status === 'Pendente').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Orçamentos</h1>
        <Button onClick={adicionarOrcamento}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Orçamento
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{orcamentos.length}</div>
            <div className="text-sm text-muted-foreground">Total de Orçamentos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{orcamentosAprovados}</div>
            <div className="text-sm text-muted-foreground">Aprovados</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">{orcamentosPendentes}</div>
            <div className="text-sm text-muted-foreground">Pendentes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">R$ {(valorTotal / 1000).toFixed(0)}k</div>
            <div className="text-sm text-muted-foreground">Valor Total</div>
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
                placeholder="Buscar orçamentos..."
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Orçamentos */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Orçamentos ({orcamentosFiltrados.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Número</TableHead>
                      <TableHead>Fornecedor</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Prazo Entrega</TableHead>
                      <TableHead>Pagamento</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orcamentosFiltrados.map((orcamento) => (
                      <TableRow 
                        key={orcamento.id}
                        className={`cursor-pointer hover:bg-muted/50 ${
                          orcamentoSelecionado?.id === orcamento.id ? 'bg-muted' : ''
                        }`}
                        onClick={() => setOrcamentoSelecionado(orcamento)}
                      >
                        <TableCell className="font-medium">{orcamento.numero}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{orcamento.fornecedor}</div>
                            <div className="text-sm text-muted-foreground">{orcamento.descricao}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-bold text-green-600">
                          R$ {orcamento.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell>{orcamento.prazoEntrega} dias</TableCell>
                        <TableCell>{orcamento.prazoPagamento}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(orcamento.status)}>
                            {orcamento.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation()
                                removerOrcamento(orcamento.id)
                              }}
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

        {/* Detalhes do Orçamento */}
        <div>
          {orcamentoSelecionado ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Detalhes do Orçamento</span>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{orcamentoSelecionado.numero}</h3>
                    <p className="text-muted-foreground">{orcamentoSelecionado.descricao}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Fornecedor:</span>
                      <p>{orcamentoSelecionado.fornecedor}</p>
                    </div>
                    <div>
                      <span className="font-medium">Status:</span>
                      <p>
                        <Badge className={getStatusColor(orcamentoSelecionado.status)}>
                          {orcamentoSelecionado.status}
                        </Badge>
                      </p>
                    </div>
                    <div>
                      <span className="font-medium">Data Orçamento:</span>
                      <p>{new Date(orcamentoSelecionado.dataOrcamento).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div>
                      <span className="font-medium">Validade:</span>
                      <p>{new Date(orcamentoSelecionado.dataValidade).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div>
                      <span className="font-medium">Prazo Entrega:</span>
                      <p>{orcamentoSelecionado.prazoEntrega} dias</p>
                    </div>
                    <div>
                      <span className="font-medium">Prazo Pagamento:</span>
                      <p>{orcamentoSelecionado.prazoPagamento}</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium">Condições de Pagamento:</span>
                    <p className="text-sm">{orcamentoSelecionado.condicoesPagamento}</p>
                  </div>

                  {orcamentoSelecionado.observacoes && (
                    <div>
                      <span className="font-medium">Observações:</span>
                      <p className="text-sm">{orcamentoSelecionado.observacoes}</p>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Itens do Orçamento</h4>
                    <div className="space-y-2">
                      {orcamentoSelecionado.itens.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div>
                            <div className="font-medium">{item.produto}</div>
                            <div className="text-muted-foreground">
                              {item.quantidade}x R$ {item.valorUnitario.toFixed(2)}
                            </div>
                          </div>
                          <div className="font-medium">
                            R$ {item.valorTotal.toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold">Valor Total:</span>
                      <span className="text-xl font-bold text-green-600">
                        R$ {orcamentoSelecionado.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-4">
                    <Button className="flex-1" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Editar
                    </Button>
                    <Button className="flex-1">
                      <Calculator className="h-4 w-4 mr-2" />
                      Aprovar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Calculator className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Selecione um orçamento para ver os detalhes
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

