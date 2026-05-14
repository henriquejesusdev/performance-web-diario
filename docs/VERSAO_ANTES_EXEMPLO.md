# Versão antes da otimização

Use este arquivo para documentar os problemas da versão inicial.

Problemas simulados encontrados:

- Imagens em formato pesado, como PNG/JPG, sem compressão adequada.
- Ausência de loading="lazy" em imagens fora da primeira dobra.
- Imports e funções não utilizados.
- CSS maior do que o necessário.
- Página carregando recursos que não eram essenciais no primeiro carregamento.

Print sugerido: salve o primeiro relatório em `public/reports/lighthouse-antes.png` ou `public/reports/lighthouse-antes.pdf`.
