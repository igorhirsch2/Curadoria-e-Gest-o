import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { MapPin, Package, Store, Warehouse, Search, Filter, Plus, Edit, Trash2, ArrowRightLeft } from 'lucide-react'

const initialItens = [
  {
    id: 1,
    codigo: 'VF-2024-001-P',
    nome: 'Vestido Floral P',
    categoria: 'Vestidos',
    fornecedor: 'Têxtil Moderna Ltda',
    localizacao: 'Loja',
    setor: 'Área de Vendas',
    prateleira: 'A-01',
    quantidade: 25,
    quantidadeMinima: 10,
    dataUltimaMovimentacao: '2024-02-14',
    responsavel: 'Maria Silva',
    observacoes: 'Produto em destaque na vitrine'
  },
  {
    id: 2,
    codigo: 'VF-2024-001-M',
    nome: 'Vestido Floral M',
    categoria: 'Vestidos',
    fornecedor: 'Têxtil Moderna Ltda',
    localizacao: 'Estoque',
    setor: 'Depósito A',
    prateleira: 'EST-A-15',
    quantidade: 45,
    quantidadeMinima: 15,
    dataUltimaMovimentacao: '2024-02-14',
    responsavel: 'João Santos',
    observacoes: 'Estoque principal'
  },
  {
    id: 3,
    codigo: 'BB-2024-002-P',
    nome: 'Blusa Básica Branca P',
    categoria: 'Blusas',
    fornecedor: 'Confecções Alpha',
    localizacao: 'Loja',
    setor: 'Área de Vendas',
    prateleira: 'B-03',
    quantidade: 8,
    quantidadeMinima: 10,
    dataUltimaMovimentacao: '2024-02-15',
    responsavel: 'Ana Costa',
    observacoes: 'Estoque baixo - necessário reposição'
  },
  {
    id: 4,
    codigo: 'BB-2024-002-M',
    nome: 'Blusa Básica Branca M',
    categoria: 'Blusas',
    fornecedor: 'Confecções Alpha',
    localizacao: 'Estoque',
    setor: 'Depósito B',
    prateleira: 'EST-B-08',
    quantidade: 35,
    quantidadeMinima: 12,
    dataUltimaMovimentacao: '2024-02-15',
    responsavel: 'Carlos Lima',
    observacoes: 'Pronto para transferência'
  },
  {
    id: 5,
    codigo: 'SM-2024-004-G',
    nome: 'Saia Midi Plissada G',
    categoria: 'Saias',
    fornecedor: 'Aviamentos Premium',
    localizacao: 'Loja',
    setor: 'Área de Vendas',
    prateleira: 'C-02',
    quantidade: 12,
    quantidadeMinima: 8,
    dataUltimaMovimentacao: '2024-02-16',
    responsavel: 'Maria Silva',
    observacoes: 'Produto sazonal'
  }
]

const localizacaoOptions = ['Todas', 'Loja', 'Estoque']
const categoriaOptions = ['Todas', 'Vestidos', 'Blusas', 'Calças', 'Saias', 'Acessórios']

const getLocalizacaoColor = (localizacao) => {
  switch (localizacao) {
    case 'Loja': return 'bg-blue-100 text-blue-800'
    case 'Estoque': return 'bg-green-100 text-green-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getLocalizacaoIcon = (localizacao) => {
  switch (localizacao) {
    case 'Loja': return <Store className="h-4 w-4" />
    case 'Estoque': return <Warehouse className="h-4 w-4" />
    default: return <Package className="h-4 w-4" />
  }
}

const getEstoqueStatus = (quantidade, quantidadeMinima) => {
  if (quantidade <= quantidadeMinima) {
    return { status: 'Baixo', color: 'bg-red-100 text-red-800' }
  } else if (quantidade <= quantidadeMinima * 1.5) {
    return { status: 'Médio', color: 'bg-yellow-100 text-yellow-800' }
  } else {
    return { status: 'Alto', color: 'bg-green-100 text-green-800' }
  }
}

export default function Local() {
  const [itens, setItens] = useState(initialItens)
  const [filtros, setFiltros] = useState({
    busca: '',
    localizacao: 'Todas',
    categoria: 'Todas'
  })
  const [itemSelecionado, setItemSelecionado] = useState(null)

  const itensFiltrados = itens.filter(item => {
    const matchBusca = item.codigo.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      item.nome.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      item.fornecedor.toLowerCase().includes(filtros.busca.toLowerCase()) ||
                      item.prateleira.toLowerCase().includes(filtros.busca.toLowerCase())
    
    const matchLocalizacao = filtros.localizacao === 'Todas' || item.localizacao === filtros.localizacao
    const matchCategoria = filtros.categoria === 'Todas' || item.categoria === filtros.categoria

    return matchBusca && matchLocalizacao && matchCategoria
  })

  const adicionarItem = () => {
    const novoItem = {
      id: Date.now(),
      codigo: `ITEM-${Date.now()}`,
      nome: 'Novo Item',
      categoria: 'Blusas',
      fornecedor: 'Fornecedor',
      localizacao: 'Estoque',
      setor: 'Depósito A',
      prateleira: 'A-00',
      quantidade: 0,
      quantidadeMinima: 5,
      dataUltimaMovimentacao: new Date().toISOString().split('T')[0],
      responsavel: 'Usuário',
      observacoes: ''
    }
    setItens([...itens, novoItem])
  }

  const removerItem = (id) => {
    setItens(itens.filter(i => i.id !== id))
    if (itemSelecionado?.id === id) {
      setItemSelecionado(null)
    }
  }

  const transferirItem = (id, novaLocalizacao) => {
    setItens(itens.map(item => 
      item.id === id 
        ? { 
            ...item, 
            localizacao: novaLocalizacao,
            setor: novaLocalizacao === 'Loja' ? 'Área de Vendas' : 'Depósito A',
            dataUltimaMovimentacao: new Date().toISOString().split('T')[0]
          }
        : item
    ))
  }

  const totalItens = itens.length
  const itensLoja = itens.filter(i => i.localizacao === 'Loja').length
  const itensEstoque = itens.filter(i => i.localizacao === 'Estoque').length
  const itensEstoqueBaixo = itens.filter(i => i.quantidade <= i.quantidadeMinima).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Localização</h1>
        <Button onClick={adicionarItem}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Item
        </Button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{totalItens}</div>
                <div className="text-sm text-muted-foreground">Total de Itens</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Store className="h-6 w-6 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-blue-600">{itensLoja}</div>
                <div className="text-sm text-muted-foreground">Na Loja</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Warehouse className="h-6 w-6 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-green-600">{itensEstoque}</div>
                <div className="text-sm text-muted-foreground">No Estoque</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Package className="h-6 w-6 text-red-600" />
              <div>
                <div className="text-2xl font-bold text-red-600">{itensEstoqueBaixo}</div>
                <div className="text-sm text-muted-foreground">Estoque Baixo</div>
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
                placeholder="Buscar itens..."
                value={filtros.busca}
                onChange={(e) => setFiltros({...filtros, busca: e.target.value})}
                className="pl-10"
              />
            </div>
            
            <Select value={filtros.localizacao} onValueChange={(value) => setFiltros({...filtros, localizacao: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Localização" />
              </SelectTrigger>
              <SelectContent>
                {localizacaoOptions.map(localizacao => (
                  <SelectItem key={localizacao} value={localizacao}>{localizacao}</SelectItem>
                ))}
              </SelectContent>
            </Select>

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
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tabela de Itens */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Itens ({itensFiltrados.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Código</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>Localização</TableHead>
                      <TableHead>Prateleira</TableHead>
                      <TableHead>Quantidade</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {itensFiltrados.map((item) => {
                      const estoqueStatus = getEstoqueStatus(item.quantidade, item.quantidadeMinima)
                      
                      return (
                        <TableRow 
                          key={item.id}
                          className={`cursor-pointer hover:bg-muted/50 ${
                            itemSelecionado?.id === item.id ? 'bg-muted' : ''
                          }`}
                          onClick={() => setItemSelecionado(item)}
                        >
                          <TableCell className="font-medium">{item.codigo}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{item.nome}</div>
                              <div className="text-sm text-muted-foreground">{item.categoria}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getLocalizacaoIcon(item.localizacao)}
                              <Badge className={getLocalizacaoColor(item.localizacao)}>
                                {item.localizacao}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">{item.setor}</div>
                          </TableCell>
                          <TableCell className="font-mono">{item.prateleira}</TableCell>
                          <TableCell>
                            <div className="text-center">
                              <div className="font-bold">{item.quantidade}</div>
                              <div className="text-xs text-muted-foreground">
                                min: {item.quantidadeMinima}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={estoqueStatus.color}>
                              {estoqueStatus.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button variant="outline" size="icon">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const novaLocalizacao = item.localizacao === 'Loja' ? 'Estoque' : 'Loja'
                                  transferirItem(item.id, novaLocalizacao)
                                }}
                              >
                                <ArrowRightLeft className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  removerItem(item.id)
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalhes do Item */}
        <div>
          {itemSelecionado ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {getLocalizacaoIcon(itemSelecionado.localizacao)}
                  <span>Detalhes do Item</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{itemSelecionado.nome}</h3>
                    <p className="text-muted-foreground">{itemSelecionado.codigo}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div>
                      <span className="font-medium">Categoria:</span>
                      <p><Badge variant="outline">{itemSelecionado.categoria}</Badge></p>
                    </div>
                    <div>
                      <span className="font-medium">Fornecedor:</span>
                      <p>{itemSelecionado.fornecedor}</p>
                    </div>
                    <div>
                      <span className="font-medium">Localização:</span>
                      <p>
                        <Badge className={getLocalizacaoColor(itemSelecionado.localizacao)}>
                          {itemSelecionado.localizacao}
                        </Badge>
                      </p>
                    </div>
                    <div>
                      <span className="font-medium">Setor:</span>
                      <p>{itemSelecionado.setor}</p>
                    </div>
                    <div>
                      <span className="font-medium">Prateleira:</span>
                      <p className="font-mono">{itemSelecionado.prateleira}</p>
                    </div>
                    <div>
                      <span className="font-medium">Quantidade:</span>
                      <p className="text-lg font-bold">{itemSelecionado.quantidade}</p>
                    </div>
                    <div>
                      <span className="font-medium">Quantidade Mínima:</span>
                      <p>{itemSelecionado.quantidadeMinima}</p>
                    </div>
                    <div>
                      <span className="font-medium">Status do Estoque:</span>
                      <p>
                        <Badge className={getEstoqueStatus(itemSelecionado.quantidade, itemSelecionado.quantidadeMinima).color}>
                          {getEstoqueStatus(itemSelecionado.quantidade, itemSelecionado.quantidadeMinima).status}
                        </Badge>
                      </p>
                    </div>
                    <div>
                      <span className="font-medium">Última Movimentação:</span>
                      <p>{new Date(itemSelecionado.dataUltimaMovimentacao).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div>
                      <span className="font-medium">Responsável:</span>
                      <p>{itemSelecionado.responsavel}</p>
                    </div>
                  </div>

                  {itemSelecionado.observacoes && (
                    <div>
                      <span className="font-medium">Observações:</span>
                      <p className="text-sm bg-muted p-2 rounded">{itemSelecionado.observacoes}</p>
                    </div>
                  )}

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Ações Rápidas</h4>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => {
                          const novaLocalizacao = itemSelecionado.localizacao === 'Loja' ? 'Estoque' : 'Loja'
                          transferirItem(itemSelecionado.id, novaLocalizacao)
                        }}
                      >
                        <ArrowRightLeft className="h-4 w-4 mr-2" />
                        Transferir para {itemSelecionado.localizacao === 'Loja' ? 'Estoque' : 'Loja'}
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Edit className="h-4 w-4 mr-2" />
                        Editar Informações
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Selecione um item para ver os detalhes de localização
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

