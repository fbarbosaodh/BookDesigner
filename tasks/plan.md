# Plano de implementação — BookDesigner V1

## Ordem e checkpoints

1. **Fundação do modelo (`project-model`)**
   - Tipos de projeto, formatos A4/livro, blocos de conteúdo, perfis de referência e elementos.
   - Schema versionado e invariantes de preservação do texto.
   - Checkpoint: build TypeScript e testes de criação/validação.

2. **Layout (`layout-engine`)**
   - Composição determinística de texto, títulos, listas e citações.
   - Paginação com margens, sangria, área segura e diagnóstico de overflow.
   - Checkpoint: fixtures e testes de quebras, continuidade e conteúdo integral.

3. **Análise de referências (`reference-analysis`)**
   - Importação de metadata, deteção geométrica básica e perfil com confiança.
   - Checkpoint: fixtures de imagens/PDF e revisão do perfil.

4. **Inteligência editorial (`editorial-intelligence`)**
   - Segmentação estrutural e classificação explicável dos seis modelos.
   - Checkpoint: fixtures de capítulo português e justificativas.

5. **Shell desktop e editores**
   - Electron/React, armazenamento local, editor visual e editor estrutural sobre o mesmo snapshot.
   - Checkpoint: fluxo manual de criar projeto, editar e reabrir.

6. **Exportação e pré-impressão (`export-engine`)**
   - IDML estruturado, PDF e relatório de erros.
   - Checkpoint: inspeção do ZIP/XML e teste real no InDesign quando disponível.

7. **Imagens, licenciamento e release Windows**
   - Adaptadores opt-in, limites, licença de teste, instalador NSIS e CI Windows.
   - Checkpoint: nenhum custo externo por defeito e artefacto instalável.

## Decisões de execução

- Manter todos os módulos independentes de Electron até ao passo 5.
- Usar TypeScript strict e testes unitários desde o primeiro módulo.
- Fazer commits pequenos após cada checkpoint aprovado pelos testes.
- Não adicionar provedores pagos nem credenciais nesta fase.
