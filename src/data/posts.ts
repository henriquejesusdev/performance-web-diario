export type Post = {
  id: number;
  titulo: string;
  categoria: string;
  resumo: string;
  imagem: string;
};

export const posts: Post[] = [
  {
    id: 1,
    titulo: 'Como medir performance com Lighthouse',
    categoria: 'Medição',
    resumo: 'Aprenda a identificar métricas como FCP, LCP, CLS e TBT para entender gargalos reais.',
    imagem: '/images/lighthouse.webp'
  },
  {
    id: 2,
    titulo: 'Otimizando imagens para web',
    categoria: 'Imagens',
    resumo: 'Uso de WebP, dimensões corretas e lazy loading para reduzir o peso carregado na página.',
    imagem: '/images/images.webp'
  },
  {
    id: 3,
    titulo: 'Removendo código não utilizado',
    categoria: 'JavaScript',
    resumo: 'Imports desnecessários e funções mortas aumentam bundle e prejudicam o carregamento inicial.',
    imagem: '/images/code.webp'
  },
  {
    id: 4,
    titulo: 'CSS enxuto e responsivo',
    categoria: 'CSS',
    resumo: 'Estilos organizados ajudam a reduzir custo de renderização e melhoram a estabilidade visual.',
    imagem: '/images/css.webp'
  }
];
