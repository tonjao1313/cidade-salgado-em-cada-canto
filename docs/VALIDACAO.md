# Conferência da primeira versão

Conferência realizada em 30/11/2026, com o catálogo de demonstração.

## Verificação do projeto

- Instalação das dependências concluída, com arquivo de versões `package-lock.json`.
- `npm run build` concluído: verificação TypeScript estrita e geração do site estático em `dist/`.
- Servidor de prévia respondeu com HTTP 200.
- 25 verificações isoladas passaram para busca, filtros, identificação dos registros, seleção de coordenadas e contrato do mapa. Foram cobertos acentos, caixa, múltiplos termos, categoria combinada com busca, ausência de resultados, exclusão de demonstrações e de locais privados ou não verificados, coordenadas inválidas e limpeza da integração.

## Conferência no navegador

- Página inicial, Quem Somos, cinco categorias e Privacidade/LGPD abriram pelos links do menu.
- Filtros: História apresentou 2 registros; as outras quatro categorias, 1 registro cada; todas as categorias, 6 registros.
- Busca sem acentos e em maiúsculas, estado sem resultados e limpeza dos filtros funcionaram.
- Cartão abriu os detalhes. A atualização do endereço direto manteve a página correta.
- Voltar e avançar no navegador alternaram corretamente entre categoria e mapa.
- Menu de celular abriu, fechou com Esc e fechou após selecionar uma página.
- Layout inspecionado visualmente no computador e em largura de 390 px. Na largura de 320 px, um excesso de largura foi corrigido e a ausência de rolagem horizontal foi confirmada na página de categoria.
- A área do mapa informou a ausência de coordenadas verificadas, sem criar marcadores fictícios.
- Nenhum erro ou aviso apareceu no console durante os fluxos conferidos.

## Limites desta conferência

As telas móveis foram simuladas no navegador; não houve teste em aparelho físico. Não foram verificadas tecnologias assistivas externas, todos os navegadores ou imagens finais da equipe. Como o catálogo inicial não contém fotografias, o tratamento de arquivo de foto ausente foi preparado no código e ainda precisa ser conferido com os arquivos reais.

O mapa geográfico e a publicação em hospedagem externa não foram realizados. A página de privacidade é preliminar. Esta conferência não equivale à aprovação acadêmica nem substitui os requisitos autorais do TAP.
