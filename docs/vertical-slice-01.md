# Vertical slice 01 — modelo e layout

Este slice implementa o primeiro núcleo executável do BookDesigner: formatos A4 e 15,5 × 23 cm, projeto editorial versionado, blocos de conteúdo com texto fonte preservado e composição determinística em caixas de texto editáveis.

A paginação atual estima linhas por comprimento de texto e aplica um algoritmo first-fit. Isto é deliberadamente uma base testável, não uma promessa de qualidade tipográfica final. Ainda não há hifenização, fontes reais, viúvas/órfãs, imagens, análise de referências, interface Electron ou exportação IDML.

O próximo checkpoint deve estabilizar a resolução dos pacotes, executar build/testes e só então iniciar o analisador de referências.
