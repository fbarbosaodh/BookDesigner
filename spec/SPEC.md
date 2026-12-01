# Spec: BookDesigner — V1

## Status

Proposta para revisão e aprovação. O repositório oficial é `fbarbosaodh/BookDesigner`.

## Objective

Construir a fundação de um aplicativo desktop para Windows que transforme conteúdo editorial e referências visuais em páginas editáveis, preservando integralmente o texto original. A V1 deve estabelecer um núcleo offline determinístico e testável, com um modelo de dados comum aos editores e exportação editável para IDML como objetivo técnico prioritário.

O produto deverá suportar A4 e 15,5 × 23 cm, os seis modelos editoriais A, B, C, D, E1 e E2, projetos locais, análise revisável de referências, classificação editorial, composição paginada, edição visual/estrutural sincronizada e validação pré-impressão. Integrações externas serão adaptadores opcionais e não poderão gerar despesas sem autorização.

## Architecture and Tech Stack

- **Desktop:** Electron + React + TypeScript, empacotado para Windows com electron-builder.
- **Core editorial:** pacotes TypeScript puros, sem dependência de Electron ou React, para permitir testes rápidos e futura execução headless.
- **Persistência:** formato de projeto versionado em JSON com diretório de assets; avaliar SQLite apenas quando a escala de projetos justificar a migração.
- **Canvas/editor:** renderização própria baseada em elementos estruturados; não usar a imagem de referência como fundo da composição final.
- **Exportação:** gerador IDML baseado em ZIP/XML, com PDF como saída adicional. INDD só será considerado mediante automação legítima do InDesign e teste real; não será prometida compatibilidade integral.
- **Testes:** Vitest para núcleo e componentes; Playwright/Electron só quando o shell existir.
- **Qualidade:** TypeScript strict, ESLint, Prettier, validação de schemas e CI no GitHub.

### Justificativa

Electron reduz risco de integração para uma interface editorial rica e mantém a possibilidade de distribuir um instalador autónomo para Windows. Separar o núcleo editorial do shell evita acoplamento e permite testar paginação, preservação de conteúdo e exportação sem abrir a interface. IDML é o caminho mais realista para preservar caixas de texto, imagens, estilos e geometria editáveis; INDD é formato proprietário e depende de uma instalação/licença do InDesign.

## Commands

Os comandos serão ativados durante a implementação do shell:

```text
npm install
npm run dev
npm run build
npm test
npm run lint
npm run package:win
```

## Project Structure

```text
apps/desktop/       → Electron main/preload e interface React
packages/model/     → tipos, schemas e migrações do projeto editorial
packages/reference/ → importação e análise de referências
packages/editorial/ → classificação semântica e regras editoriais
packages/layout/    → composição e paginação determinísticas
packages/export/    → IDML, PDF e pré-impressão
packages/images/    → contratos de provedores de imagem e limites
packages/licensing/ → contratos de licença e modo de testes
spec/               → mapa de capacidades e especificações
plans/              → planos aprovados e tarefas incrementais
docs/               → decisões técnicas e guias
fixtures/           → documentos e referências pequenas para testes
```

## Shared Project Model

O projeto será versionado e conterá, no mínimo:

- `projectId`, versão do schema e metadados.
- `pageFormat`: `A4` ou `BOOK_155x230`, dimensões, margens, medianiz, sangria e área segura em milímetros.
- `referenceProfiles`: perfil técnico editável de cada modelo aprovado, com tipografia, cores, margens, grelha e elementos decorativos.
- `contentBlocks`: texto original, identificador estável, ordem, hierarquia e classificação editorial. O texto original será imutável no bloco-fonte; edições autorizadas gerarão revisão explícita.
- `pages` e `elements`: caixas de texto, imagens, formas, cabeçalhos, rodapés e numeração com geometria e estilos editáveis.
- `assets`: referências, imagens geradas/importadas, hashes e metadados de resolução/licença.
- `auditLog`: alterações que afetem conteúdo, paginação, estilos ou exportação.

A comunicação entre módulos ocorrerá por funções tipadas e eventos de domínio; o layout recebe um snapshot do modelo e devolve um novo snapshot/diagnóstico, sem depender da UI.

## Reference Reconstruction Strategy

1. Importar imagem/PDF e preservar o original como asset de referência.
2. Extrair dimensões, margens aparentes, regiões, cores, blocos de texto e imagens; usar OCR apenas como evidência auxiliar.
3. Produzir um `ReferenceProfile` com confiança por parâmetro e origem (`detected`, `suggested`, `manual`).
4. Sugerir fontes equivalentes quando a fonte exata não puder ser identificada.
5. Permitir revisão manual antes de aprovar.
6. Reconstruir com elementos editáveis: a referência nunca será usada como fundo da página final.

A primeira versão deve ser transparente sobre incerteza: análise automática não garante identificação exata de fonte, intenção editorial ou textura.

## Editorial Intelligence and Layout

Começar com regras explicáveis e classificadores locais baseados em estrutura, marcadores, comprimento, pontuação e contexto; criar uma interface de classificador para incorporar modelos de linguagem posteriormente. Cada classificação deverá conter confiança e justificativa. O layout deve implementar viúvas/órfãs, títulos isolados, continuidade de blocos, limites de densidade e preservação de ordem.

O texto fonte deve ser comparado antes/depois da composição. Qualquer perda, duplicação ou alteração não autorizada deve bloquear a exportação e gerar erro explícito.

## Image Generation Strategy

Usar `ImageProvider` como adaptador. O modo inicial será importação local e provedor nulo/desativado. Provedores remotos só serão implementados após verificar acesso, preço, limites e autorização do proprietário; limites de quantidade e orçamento ficarão no projeto. Não incluir chaves no código.

## Export and InDesign

Implementar primeiro um subconjunto IDML com spread, páginas, text frames, gráficos, stories, estilos e geometria. Gerar o pacote XML/ZIP e validar a estrutura localmente. Documentar incompatibilidades e testar em uma instalação real do InDesign quando disponível. PDF não substituirá o IDML como artefacto editável.

A validação pré-impressão deve verificar resolução, fontes, sangria, objetos fora da página, sobreposição suspeita, texto cortado, elementos ausentes e integridade do texto fonte.

## Windows Packaging

Empacotar com electron-builder, instalador NSIS, atalhos e ícone. A build Windows deverá correr em CI ou num ambiente Windows; a validação local Linux será limitada à compilação do núcleo e ao empacotamento verificável dos artefactos não nativos.

## Licensing

Manter o licensing como módulo isolado. A primeira versão usará licença de desenvolvimento/local e não fará chamadas de cobrança. Produção deverá incluir servidor de validação, dispositivo autorizado, expiração, tolerância offline e revogação, mas depende da escolha de infraestrutura e política comercial. Não prometer proteção absoluta contra engenharia reversa.

## Risks and Mitigations

- **Reconstrução visual imperfeita:** confiança por parâmetro, revisão humana e comparação lado a lado.
- **Compatibilidade IDML/INDD:** implementar subconjunto testável, documentar limites e evitar promessas de INDD sem teste.
- **Paginação complexa:** núcleo determinístico, fixtures e testes de regressão visual/estrutural.
- **OCR e semântica:** preservar original, apresentar confiança e permitir correção.
- **Custos de IA/API:** provedores opcionais, limites e opt-in.
- **Windows/Electron:** CI Windows e testes de instalação antes de release.
- **Licenciamento:** servidor e políticas separados do núcleo, com tolerância offline configurável.

## Testing Strategy

- Testes unitários para schemas, migrações, classificação, paginação e validação.
- Testes de integração para pipeline conteúdo → layout → exportação.
- Fixtures com texto português e casos de títulos, listas, citações e quebras.
- Testes de preservação byte/semântica do conteúdo original.
- Testes de contrato para IDML e relatórios de pré-impressão.
- Testes manuais documentados para abrir IDML no InDesign quando o ambiente estiver disponível.

## Success Criteria

1. Criar e salvar um projeto com A4 ou 15,5 × 23 cm.
2. Importar referências e obter perfis revisáveis com confiança e parâmetros editáveis.
3. Importar um capítulo sem alterar o texto fonte.
4. Classificar blocos e selecionar um dos seis modelos com justificativa.
5. Gerar páginas com regras básicas de paginação e elementos editáveis.
6. Refletir alterações do modelo entre editor visual e estrutural.
7. Bloquear exportação quando houver perda de conteúdo ou erro crítico de pré-impressão.
8. Gerar PDF e IDML estruturado para o subconjunto suportado.
9. Produzir testes automatizados reproduzíveis para o fluxo núcleo.
10. Gerar instalador Windows quando houver ambiente de build Windows/CI configurado.

## Out of Scope (Deferred)

- Identificação perfeita de qualquer fonte, textura ou intenção estética; depende de visão/OCR e revisão humana.
- Geração de imagens remota por defeito; depende de custos, credenciais e autorização.
- INDD nativo; depende de automação legítima e instalação do InDesign.
- Serviço de contas, pagamentos e painel remoto; V1 prepara contratos, mas não inclui cobrança.
- Colaboração multiutilizador e sincronização cloud.
- Licença anti-pirataria absoluta.

## Boundaries

### Always do

- Preservar o conteúdo original e validar antes de exportar.
- Manter o núcleo independente da UI.
- Executar testes antes de cada commit funcional.
- Documentar limitações e decisões.
- Manter segredos fora do repositório.

### Ask first

- Introduzir serviços pagos, APIs remotas ou custos recorrentes.
- Alterar significativamente o formato do projeto.
- Ativar cobrança, licenciamento de produção ou publicação automática.
- Remover critérios de aceitação ou reduzir a editabilidade.

### Never do

- Criar outro repositório.
- Achatar a página inteira como imagem para substituir a exportação editável.
- Alterar, resumir ou excluir texto sem autorização explícita.
- Cometer tokens, chaves ou palavras-passe.
- Declarar um módulo concluído sem execução dos testes correspondentes.

## Open Questions

1. O repositório deve permanecer privado? O estado observado atualmente é público.
2. Existe uma máquina Windows ou runner CI disponível para validar o instalador e o IDML no InDesign?
3. Qual é a política comercial desejada para fontes licenciadas e imagens geradas?
4. O proprietário aprova Electron como shell desktop, mantendo o núcleo TypeScript independente?
5. Qual deve ser o formato de armazenamento preferido a longo prazo: JSON versionado, SQLite ou híbrido?
