# Diário de Performance

Projeto front-end criado para a atividade de **Performance Web**. A aplicação demonstra uma página otimizada com foco em boas práticas de carregamento, imagens, CSS, JavaScript e análise com Lighthouse.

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

Para gerar a versão final minificada:

```bash
npm run build
npm run preview
```

Abra:

```bash
http://localhost:4173
```

## Análise inicial

A análise inicial foi feita no Chrome DevTools, usando a aba **Lighthouse**.

Configuração usada:

- Mode: Navigation
- Device: Mobile
- Categories: Performance, Accessibility, Best Practices e SEO
- Network: simulação padrão do Lighthouse

### Gargalos identificados antes da otimização

- Imagens não estavam otimizadas.
- Algumas imagens carregavam mesmo fora da área inicial da página.
- Existiam imports e trechos de código sem uso.
- CSS poderia ser reduzido e melhor organizado.
- O carregamento inicial poderia ser melhorado com arquivos menores.

Print/relatório inicial:

> Adicione aqui o print ou PDF gerado antes da otimização.

Exemplo de arquivo:

```txt
public/reports/lighthouse-antes.pdf
```

## Melhorias aplicadas

### 1. Otimização de imagens

- Imagens convertidas para `.webp`.
- Imagens redimensionadas para o tamanho usado na interface.
- Uso de `loading="lazy"` nas imagens que não aparecem no topo da página.
- Uso de `decoding="async"` para melhorar o carregamento visual.
- Definição de `width` e `height` para reduzir problemas de layout.

### 2. HTML, CSS e JavaScript

- Build de produção com Vite, que gera arquivos minificados automaticamente.
- CSS revisado e mantido apenas com classes usadas no projeto.
- Remoção de funções, estilos e imports não utilizados.

### 3. Imports mais enxutos

- Uso apenas dos componentes necessários da biblioteca `lucide-react`.
- Evitado o uso de bibliotecas grandes sem necessidade.

## Reanálise após otimização

Após aplicar as melhorias, foi gerado um novo relatório no Lighthouse.

Print/relatório final:

> Adicione aqui o print ou PDF gerado depois da otimização.

Exemplo de arquivo:

```txt
public/reports/lighthouse-depois.pdf
```

## Comparativo antes e depois

| Métrica | Antes | Depois | Comentário |
|---|---:|---:|---|
| Performance | ___ | ___ | Melhorou após reduzir peso das imagens e gerar build minificado. |
| Accessibility | ___ | ___ | Melhorou com textos alternativos nas imagens. |
| Best Practices | ___ | ___ | Melhorou com recursos otimizados e estrutura limpa. |
| SEO | ___ | ___ | Melhorou com meta description e HTML semântico. |

## Técnicas que trouxeram maior impacto

As melhorias com maior impacto foram a conversão das imagens para `.webp`, o uso de `loading="lazy"` nas imagens fora da primeira dobra e a geração do build de produção minificado com Vite. Essas ações reduzem o tamanho dos recursos carregados e melhoram a experiência do usuário, principalmente em conexões lentas.

## Como gerar os relatórios da atividade

### Relatório antes

1. Rode o projeto em modo desenvolvimento:

```bash
npm run dev
```

2. Abra o Chrome em:

```bash
http://localhost:5173
```

3. Aperte `F12`.
4. Vá na aba **Lighthouse**.
5. Selecione **Mobile**.
6. Marque **Performance**, **Accessibility**, **Best Practices** e **SEO**.
7. Clique em **Analyze page load**.
8. Tire print da pontuação ou salve o relatório em PDF.
9. Salve como:

```txt
public/reports/lighthouse-antes.pdf
```

### Relatório depois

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
5. Salve como:

```txt
public/reports/lighthouse-depois.pdf
```

## Como salvar o relatório em PDF

Depois que o Lighthouse terminar:

1. Clique nos três pontinhos no canto superior do relatório.
2. Clique em **Print**.
3. Escolha **Salvar como PDF**.
4. Salve o arquivo na pasta `public/reports`.

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "Projeto de performance web otimizado"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/performance-web-diario.git
git push -u origin main
```
