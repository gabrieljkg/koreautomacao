import React, { useState } from 'react';
import { Product } from '../types';
import { MessageCircle, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductCardProps {
  key?: React.Key | string | number;
  product: Product;
  onOpenCheckout: (product: Product) => void;
  generateWhatsAppLink: (message: string) => string;
}

export function ProductCard({ product, onOpenCheckout, generateWhatsAppLink }: ProductCardProps): React.JSX.Element {
  // Filtra as fotos válidas que o usuário cadastrou nas até 4 posições
  const originalImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.imageUrl];
  
  const validImages = originalImages.filter(img => img !== null && img !== undefined && img.trim() !== '');
  
  // Se por algum motivo o array de válidos ficou vazio, cai no fallback da imagem principal
  const imagesToShow = validImages.length > 0 ? validImages : [product.imageUrl];
  
  const [currentIdx, setCurrentIdx] = useState(0);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx(prev => (prev === 0 ? imagesToShow.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx(prev => (prev === imagesToShow.length - 1 ? 0 : prev + 1));
  };

  const activeImage = imagesToShow[currentIdx] || product.imageUrl;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full group">
      {/* Área da Imagem com Carrossel de Fotos */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center">
        <img 
          src={activeImage} 
          alt={`${product.name} - Imagem ${currentIdx + 1}`} 
          className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
        />

        {/* Controles do Carrossel (Apenas se tiver mais de 1 imagem cadastrada) */}
        {imagesToShow.length > 1 && (
          <>
            {/* Setinha Esquerda */}
            <button 
              onClick={handlePrev} 
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center border border-gray-100 shadow-sm hover:bg-white transition-colors cursor-pointer z-10"
              title="Imagem anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Setinha Direita */}
            <button 
              onClick={handleNext} 
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center border border-gray-100 shadow-sm hover:bg-white transition-colors cursor-pointer z-10"
              title="Próxima imagem"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Marcadores / Bolinhas no rodapé da imagem */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full">
              {imagesToShow.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(i);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === currentIdx ? 'bg-white w-3' : 'bg-white/50'
                  }`}
                  title={`Ver foto ${i + 1}`}
                />
              ))}
            </div>

            {/* Tag de contagem rápida */}
            <div className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
              {currentIdx + 1}/{imagesToShow.length}
            </div>
          </>
        )}
      </div>

      {/* Detalhes do produto */}
      <div className="p-6 flex flex-col flex-grow">
        <h4 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{product.name}</h4>
        <p className="text-gray-500 text-sm mb-4 flex-grow">{product.description}</p>
        
        {product.price && (
          <div className="mb-4 text-left">
            <span className="text-lg font-bold text-green-600">{product.price}</span>
          </div>
        )}

        {/* Ações / Botões */}
        <div className="space-y-2 mt-auto shrink-0">
          {product.mercadoPagoLink && (
            <button
              onClick={() => onOpenCheckout(product)}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              <CreditCard className="w-5 h-5" />
              Pagar no Débito/Crédito
            </button>
          )}

          <a 
            href={generateWhatsAppLink(`Olá! Tenho interesse no produto: *${product.name}*${product.price && product.price !== 'Sob consulta' ? ` (${product.price})` : ''}. Pode me passar mais detalhes e o prazo de envio?`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 font-bold rounded-xl transition-colors ${
              product.mercadoPagoLink 
                ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-250' 
                : 'bg-green-50 text-green-700 hover:bg-green-500 hover:text-white'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            {product.price && product.price !== 'Sob consulta' && !product.mercadoPagoLink ? 'Comprar Agora' : 'Consultar Preço'}
          </a>
        </div>
      </div>
    </div>
  );
}
