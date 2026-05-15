# Diario de Performance

Projeto front-end criado para a atividade de **Performance Web**. A aplicacao demonstra uma pagina otimizada com foco em boas praticas de carregamento, imagens, CSS, JavaScript e analise com Lighthouse.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- CSS responsivo
- Lighthouse / Chrome DevTools

## Como rodar o projeto

```bash
npm install
npm run dev
```

Abra no navegador:

```bash
http://localhost:5173
```

Para gerar a versao final minificada:

```bash
npm run build
npm run preview
```

Abra:

```bash
http://localhost:4173
```

## Breve descricao do projeto

O projeto e uma pagina em formato de diario tecnico sobre performance web. Ela apresenta cards com temas como Lighthouse, otimizacao de imagens, remocao de codigo nao utilizado e CSS responsivo.

O objetivo da atividade foi analisar uma versao inicial, identificar gargalos de carregamento e aplicar melhorias para tornar a pagina mais leve, estavel e adequada para avaliacao no Lighthouse.

## Gargalos identificados

A analise inicial foi feita no Chrome DevTools, usando a aba **Lighthouse**.

Configuracao usada:

- Mode: Navigation
- Device: Mobile
- Categories: Performance, Accessibility, Best Practices e SEO
- Network: simulacao padrao do Lighthouse

Principais gargalos encontrados antes da otimizacao:

- Imagens sem otimizacao adequada para web.
- Imagens carregando mesmo quando estavam fora da area inicial da pagina.
- Possibilidade de imports e trechos de codigo sem uso.
- CSS com margem para reducao e organizacao.
- Carregamento inicial prejudicado por arquivos maiores do que o necessario.

Relatorio da versao antes da otimizacao:

- [public/reports/relatorio-antes.pdf](public/reports/relatorio-antes.pdf)

## Melhorias aplicadas

### Otimizacao de imagens

- Imagens convertidas para `.webp`.
- Imagens redimensionadas para o tamanho usado na interface.
- Uso de `loading="lazy"` nas imagens que nao aparecem no topo da pagina.
- Uso de `decoding="async"` para melhorar o carregamento visual.
- Definicao de `width` e `height` para reduzir mudancas inesperadas de layout.

### HTML, CSS e JavaScript

- Build de producao com Vite, que gera arquivos minificados automaticamente.
- CSS revisado e mantido apenas com classes usadas no projeto.
- Remocao de funcoes, estilos e imports nao utilizados.
- Estrutura da pagina organizada com componentes React reutilizaveis.

### Boas praticas de acessibilidade e SEO

- Uso de textos alternativos nas imagens.
- HTML com estrutura semantica.
- Inclusao de metadados basicos no documento.

Relatorio da versao depois da otimizacao:

- [public/reports/relatorio-depois.pdf](public/reports/relatorio-depois.pdf)

## Comparativo antes e depois

| Item analisado | Antes | Depois | Comentario |
|---|---|---|---|
| Imagens | Recursos mais pesados e sem estrategia clara de carregamento. | Imagens em `.webp`, com dimensoes definidas e carregamento tardio quando aplicavel. | A reducao do peso das imagens ajuda principalmente no carregamento em dispositivos moveis. |
| Carregamento inicial | A pagina podia carregar recursos nao essenciais logo no inicio. | Recursos visuais fora da primeira dobra usam `loading="lazy"`. | O navegador prioriza melhor o que aparece primeiro para o usuario. |
| CSS e JavaScript | Havia margem para remover codigo desnecessario. | Build final minificado pelo Vite e codigo mais enxuto. | Arquivos menores reduzem o custo de download, parse e execucao. |
| Layout | Imagens podiam causar instabilidade visual durante o carregamento. | Imagens possuem `width` e `height` definidos. | Isso reduz deslocamentos de layout e melhora a experiencia percebida. |
| Relatorio Lighthouse | [relatorio-antes.pdf](public/reports/relatorio-antes.pdf) | [relatorio-depois.pdf](public/reports/relatorio-depois.pdf) | Os PDFs documentam os prints/resultados usados no comparativo. |

## Tecnicas que trouxeram maior impacto

As melhorias com maior impacto foram a conversao das imagens para `.webp`, o uso de `loading="lazy"` nas imagens fora da primeira dobra e a geracao do build de producao minificado com Vite. Essas acoes reduzem o tamanho dos recursos carregados e melhoram a experiencia do usuario, principalmente em conexoes lentas.

## Como gerar os relatorios da atividade

### Relatorio antes

1. Rode o projeto em modo desenvolvimento:

```bash
npm run dev
```

2. Abra o Chrome em:

```bash
http://localhost:5173
```

3. Aperte `F12`.
4. Va na aba **Lighthouse**.
5. Selecione **Mobile**.
6. Marque **Performance**, **Accessibility**, **Best Practices** e **SEO**.
7. Clique em **Analyze page load**.
8. Tire print da pontuacao ou salve o relatorio em PDF.

### Relatorio depois

1. Gere o build otimizado:

```bash
npm run build
npm run preview
```

2. Abra:

```bash
http://localhost:4173
```

3. Gere novamente o Lighthouse.
4. Tire print ou salve em PDF.

## Como salvar o relatorio em PDF

Depois que o Lighthouse terminar:

1. Clique nos tres pontinhos no canto superior do relatorio.
2. Clique em **Print**.
3. Escolha **Salvar como PDF**.
4. Salve o arquivo na pasta `public/reports`.
