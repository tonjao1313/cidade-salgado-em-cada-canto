# Manutenção do conteúdo, créditos e fontes

O catálogo de **Cidade - Salgado em Cada Canto** usa as categorias `historia`, `turismo` e `memoria-local`. Os registros ficam em `src/data/conteudos.json` e as imagens locais em `public/fotos/`.

Este guia é documentação interna de manutenção. A apresentação final do site não deve ser confundida com comprovação automática da origem dos textos, da autoria das imagens ou das permissões de divulgação.

## Preparar ou revisar um registro

1. Escolha um local ou registro de memória de Salgado relacionado a uma das três categorias.
2. Confira as informações e mantenha as fontes consultadas. Preserve os textos fornecidos pela equipe e registre sua autoria quando conhecida.
3. Produza fotografias próprias ou registre com fidelidade a procedência de outro material. Não atribua uma imagem histórica à equipe.
4. Confirme as condições de divulgação de fotografias, relatos e espaços privados quando aplicável.
5. Evite publicar endereços residenciais, contatos privados, documentos ou autorizações assinadas.
6. Revise o cadastro com outro integrante e confira o cartão, a página de detalhes e as fotografias no navegador.

Conforme a exigência acadêmica, o material autoral dos locais deve ser produzido pela equipe. Não use textos ou fotografias gerados por inteligência artificial como comprovação dessa produção.

## Campos do catálogo

| Campo | Uso |
|---|---|
| `id` | Identificador exclusivo usado no endereço de detalhes; prefira manter IDs já publicados |
| `title` | Nome do local ou do registro |
| `category` | `historia`, `turismo` ou `memoria-local` |
| `summary` | Resumo para o cartão |
| `body` | Lista de parágrafos; `**texto**` é exibido em negrito e o HTML de entrada é escapado |
| `demo` | Indicador interno do estado do registro; alterar esse campo não comprova autoria nem aprovação |
| `image` | Foto principal, ou `null` quando não houver imagem cadastrada |
| `gallery` | Lista opcional de outras fotografias do mesmo local |
| `author` | Crédito do texto, ou `null` quando não informado |
| `sources` | Referências identificadas da pesquisa; não inventar links para preencher a lista |
| `location.label` | Rótulo geográfico permitido para divulgação |
| `location.coordinates` | `null` ou coordenadas reais verificadas; não é necessário inventá-las para os links do Maps |
| `location.verified` | Estado de verificação da localização |
| `location.public` | Permissão para divulgar o rótulo ou a localização cadastrada |
| `visitInfo` | Informações de acesso confirmadas, ou `null` quando não disponíveis |

Um bairro ou nome de município contextualiza o registro, mas não confirma um endereço completo, um ponto geográfico ou o horário de um estabelecimento.

## Fotografias e galerias

Cada objeto de `image` ou de `gallery` usa os campos:

| Campo | Uso |
|---|---|
| `src` | Caminho como `fotos/nome-do-local.jpg`, sem `public/` no início |
| `alt` | Descrição objetiva da imagem |
| `author` | Crédito conhecido da fotografia, sem atribuição presumida |
| `authorization` | Registro fiel da situação de divulgação, sem documentos ou dados privados |
| `fit` | Opcional: `contain` exibe a foto inteira; `cover` preenche o quadro e pode recortar |
| `historical` | Opcional: `true` identifica uma imagem histórica, sem comprovar fonte ou direito de uso |

`image` define a capa do cartão e da página. `gallery` recebe somente imagens adicionais do **mesmo lugar**. Para lugares diferentes, crie cartões separados, cada um com seu próprio `id`, texto e fotografia.

Os arquivos devem ter nomes simples e corresponder exatamente ao caminho cadastrado. Use JPEG, PNG ou WebP para apresentação no navegador. Arquivos HEIC precisam ser convertidos para um formato compatível; mantenha os originais em local apropriado para preservar a origem do material.

Redimensione e comprima as imagens mantendo qualidade suficiente. Revise os metadados quando contiverem informações privadas. Não altere a fotografia de modo a atribuir ao lugar características que ela não registra.

## Modelo para manutenção

O bloco abaixo é apenas um modelo de cadastro. Substitua os textos entre colchetes e use uma fotografia real; não o acrescente como se fosse conteúdo concluído.

```json
{
  "id": "novo-registro",
  "title": "[Nome do local]",
  "category": "historia",
  "summary": "[Resumo produzido pela equipe]",
  "body": [
    "[Primeiro parágrafo]",
    "[Segundo parágrafo]"
  ],
  "demo": true,
  "image": {
    "src": "fotos/novo-registro.jpg",
    "alt": "[Descrição da fotografia]",
    "author": "[Crédito conhecido]",
    "authorization": "[Situação real de divulgação]",
    "fit": "contain"
  },
  "gallery": [],
  "author": null,
  "sources": [],
  "location": {
    "label": "[Rótulo geográfico, quando houver]",
    "coordinates": null,
    "verified": false,
    "public": false
  },
  "visitInfo": null
}
```

Mantenha aspas duplas, sem comentários no JSON e sem vírgula depois do último item. Uma galeria vazia pode ser omitida.

## Imagens históricas e créditos desconhecidos

Um arquivo antigo fornecido para o projeto não se torna fotografia autoral da equipe por ter sido digitalizado ou incluído no site. Preserve a indicação de imagem histórica e registre a fonte e o autor quando forem identificados.

Se uma informação de origem ou divulgação não estiver disponível, conserve o estado interno com fidelidade. Ocultar na página uma mensagem de edição não autoriza preencher o campo com uma confirmação fictícia. Créditos conhecidos e desconhecidos devem ser tratados separadamente, sem publicar declarações gerais de que todas as imagens possuem a mesma autoria ou autorização.

## Relatos e memória local

Publique apenas relatos efetivamente coletados e cuja divulgação tenha sido combinada com os participantes. Registre como a pessoa deseja ser identificada e quais trechos podem ser publicados. Não crie entrevistados, nomes ou depoimentos para preencher uma página.

Documentos de autorização e contatos de entrevistados devem permanecer fora da pasta pública e do repositório. Quando houver participação de menores de idade, siga as orientações da instituição e dos responsáveis.

## Localização e links do Google Maps

A versão de apresentação oferece links externos para consultar Salgado no Google Maps. Ela não incorpora um mapa nem publica marcadores próprios do catálogo. O serviço externo é aberto por ação do visitante e segue sua própria política de privacidade.

Não use coordenadas aleatórias ou aproximadas para aparentar uma verificação. Confirme a possibilidade de visita e a permissão de divulgação antes de cadastrar endereços precisos. A existência de um link de busca não certifica a posição ou o funcionamento de um local.

## Conferência antes de publicar

- O registro pertence a uma das três categorias e trata de Salgado?
- O texto e a imagem mantêm sua origem e seus créditos reais?
- As referências identificadas foram registradas?
- As condições de divulgação e os dados pessoais foram revisados?
- A imagem histórica continua corretamente identificada?
- A capa e a galeria mostram o mesmo local e carregam corretamente?
- As legendas e descrições alternativas correspondem às fotografias?
- Os links externos abrem o destino esperado?
- Quem Somos e Privacidade correspondem aos responsáveis e aos recursos reais?

A aparência final da interface e o indicador `demo` não substituem essa conferência nem os critérios do TAP.
