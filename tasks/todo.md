# Tarefas BookDesigner V1

- [x] Task: Implementar o modelo editorial e os formatos de página
  - Acceptance: A4 e 15,5 × 23 cm são representados em milímetros; projeto e blocos têm IDs estáveis; texto fonte é preservado.
  - Verify: `npm test -- --run model`
  - Files: `packages/model/**`, `tests/model/**`

- [x] Task: Implementar composição e paginação determinísticas
  - Acceptance: títulos, parágrafos, listas e citações viram elementos editáveis; overflow é diagnosticado.
  - Verify: `npm test -- --run layout`
  - Files: `packages/layout/**`, `tests/layout/**`

- [x] Task: Adicionar análise de referências com perfil revisável
  - Acceptance: referências importadas produzem parâmetros com origem e confiança.
  - Verify: `npm test -- --run reference`
  - Files: `packages/reference/**`, `tests/reference/**`

- [ ] Task: Adicionar classificação editorial explicável
  - Acceptance: seis modelos são selecionáveis com confiança e justificativa.
  - Verify: `npm test -- --run editorial`
  - Files: `packages/editorial/**`, `tests/editorial/**`

- [ ] Task: Criar shell Electron/React e armazenamento local
  - Acceptance: criar, guardar e reabrir projeto através da aplicação.
  - Verify: build + teste manual no Windows/CI.
  - Files: `apps/desktop/**`

- [ ] Task: Implementar editor visual e estrutural sincronizados
  - Acceptance: uma alteração em qualquer editor atualiza o snapshot comum.
  - Verify: testes de integração e teste manual.
  - Files: `apps/desktop/**`, `packages/model/**`

- [ ] Task: Implementar IDML, PDF e pré-impressão
  - Acceptance: exportar elementos estruturados; bloquear erros críticos; produzir relatório.
  - Verify: testes de contrato e inspeção de artefactos.
  - Files: `packages/export/**`, `tests/export/**`

- [ ] Task: Integrar adaptadores opcionais de imagem, licenciamento e packaging
  - Acceptance: modo local funciona sem rede/custos; instalador Windows é gerado em CI.
  - Verify: testes de contrato e pipeline Windows.
  - Files: `packages/images/**`, `packages/licensing/**`, `.github/workflows/**`
