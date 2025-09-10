import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Upload, Image as ImageIcon, X, Plus } from 'lucide-react'

const ImageItem = ({ image, onRemove }) => {
  return (
    <div
      className="relative group"
      style={{
        position: 'absolute',
        left: image.x,
        top: image.y,
        width: image.width || 200,
        height: image.height || 150,
      }}
    >
      <img
        src={image.src}
        alt={image.name}
        className="w-full h-full object-cover rounded-lg shadow-lg"
        draggable={false}
      />
      <Button
        variant="destructive"
        size="icon"
        className="absolute -top-2 -right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onRemove(image.id)}
      >
        <X className="h-3 w-3" />
      </Button>
      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 rounded-b-lg">
        {image.name}
      </div>
    </div>
  )
}

export default function Colecao() {
  const [images, setImages] = useState([
    {
      id: 1,
      name: 'Referência 1',
      src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=150&fit=crop',
      x: 50,
      y: 50,
      width: 200,
      height: 150,
    },
    {
      id: 2,
      name: 'Inspiração',
      src: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=150&fit=crop',
      x: 300,
      y: 100,
      width: 200,
      height: 150,
    },
  ])
  const [boardTitle, setBoardTitle] = useState('Coleção Verão 2024')

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id))
  }

  const addImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const newImage = {
            id: Date.now(),
            name: file.name,
            src: e.target.result,
            x: Math.random() * 300,
            y: Math.random() * 200,
            width: 200,
            height: 150,
          }
          setImages(prev => [...prev, newImage])
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  const addSampleImage = () => {
    const sampleImages = [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=150&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=150&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=150&fit=crop',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=150&fit=crop',
    ]
    
    const randomImage = sampleImages[Math.floor(Math.random() * sampleImages.length)]
    const newImage = {
      id: Date.now(),
      name: `Amostra ${images.length + 1}`,
      src: randomImage,
      x: Math.random() * 400,
      y: Math.random() * 300,
      width: 200,
      height: 150,
    }
    setImages(prev => [...prev, newImage])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-3xl font-bold text-foreground">Coleção</h1>
          <Input
            value={boardTitle}
            onChange={(e) => setBoardTitle(e.target.value)}
            className="text-lg font-medium w-64"
          />
        </div>
        <div className="flex space-x-2">
          <Button onClick={addImage} variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Upload Imagem
          </Button>
          <Button onClick={addSampleImage}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Amostra
          </Button>
        </div>
      </div>

      <Card className="min-h-[600px]">
        <CardHeader>
          <CardTitle className="flex items-center">
            <ImageIcon className="h-5 w-5 mr-2" />
            Board Visual
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-[500px] bg-muted/20 rounded-lg border-2 border-dashed border-muted-foreground/25">
            {images.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <ImageIcon className="h-12 w-12 mx-auto mb-4" />
                  <p className="text-lg font-medium">Área de trabalho vazia</p>
                  <p className="text-sm">Adicione imagens para começar sua coleção</p>
                </div>
              </div>
            ) : (
              images.map(image => (
                <ImageItem
                  key={image.id}
                  image={image}
                  onRemove={removeImage}
                />
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Estatísticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total de imagens:</span>
                <span className="font-medium">{images.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Última atualização:</span>
                <span className="font-medium">{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                Salvar Coleção
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                Exportar PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Dicas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>• Clique no X para remover imagens</p>
              <p>• Use o upload para adicionar suas próprias imagens</p>
              <p>• Adicione amostras para testar o layout</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

