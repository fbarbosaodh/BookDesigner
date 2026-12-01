# Capability Map: BookDesigner V1

| Module id              | Responsabilidade                                                                         | Depende de                                      |
| ---------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------- |
| project-model          | Modelo versionado do projeto editorial, formatos, estilos, páginas e elementos editáveis | —                                               |
| reference-analysis     | Importação e análise auditável de imagens/PDFs de referência e perfis técnicos           | project-model                                   |
| editorial-intelligence | Segmentação semântica, classificação de conteúdo e seleção de modelos                    | project-model                                   |
| layout-engine          | Composição, regras de paginação, quebra de páginas e consistência visual                 | project-model, editorial-intelligence           |
| visual-editor          | Visualização e edição gráfica sincronizada com o modelo                                  | project-model, layout-engine                    |
| structural-editor      | Edição estrutural de conteúdo, estilos e regras                                          | project-model, layout-engine                    |
| export-engine          | PDF, IDML e validação pré-impressão                                                      | project-model, layout-engine                    |
| image-providers        | Abstração de geração/importação de imagens, com limites e opt-in                         | project-model                                   |
| desktop-shell          | Aplicação Windows, armazenamento local, configurações e atualizações                     | project-model, visual-editor, structural-editor |
| licensing              | Licenciamento modular, modo de testes e tolerância offline                               | desktop-shell                                   |

**Build order:** project-model → reference-analysis + editorial-intelligence → layout-engine → visual-editor + structural-editor → export-engine + image-providers → desktop-shell → licensing.

A geração de imagens e o licenciamento ficam atrás de interfaces, para não bloquear o núcleo offline nem introduzir custos sem autorização.
