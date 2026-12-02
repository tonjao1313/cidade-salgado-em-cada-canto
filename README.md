# Cidade - Salgado em Cada Canto

Versão de apresentação **1.0.0** do site sobre a história, o turismo e a memória local de Salgado/SE. O catálogo reúne **sete registros**, organizados em **História, Turismo e Memória Local**.

O projeto foi desenvolvido com **HTML5, CSS3, TypeScript e Vite**, sem React, cadastro de visitantes, banco de dados ou backend próprio.

## Equipe e contexto acadêmico

**Instituição:** IFS - Campus Lagarto  
**Disciplina:** Gerência de Projetos — 2026.2  
**Professora:** Rosana Rocha

| Integrante | Responsabilidades |
|---|---|
| Antonio Fontes | Gerência do projeto e desenvolvimento |
| Eric Nascimento | Design e acessibilidade |
| Jader Santana | Pesquisa e conteúdo |

## Recursos da versão de apresentação

- Página inicial com a identidade visual do projeto e a bandeira de Salgado.
- Abertura panorâmica com fotografia autoral, ondas e destaques para os lugares do catálogo.
- Catálogo com sete registros, filtros pelas três categorias e busca textual.
- Páginas de detalhes com textos, fotografias, legendas e créditos informados.
- Galeria opcional para outras fotografias do mesmo local.
- Fotografias verticais e horizontais com enquadramento completo quando configuradas com `fit: "contain"`.
- Página Quem Somos com identificação da equipe e do contexto acadêmico.
- Página Fale conosco com os canais de e-mail e telefone de Antonio Fontes.
- Página de privacidade coerente com a navegação estática e os links externos.
- Links para consultar Salgado no Google Maps, abertos por ação do visitante.
- Navegação responsiva, menu de celular e foco visível para teclado.

O acesso ao Google Maps é feito por **link externo**. Não existe mapa incorporado, geolocalização do visitante ou conjunto de marcadores internos nesta versão. Um link de busca não confirma o endereço ou as condições de visitação de um estabelecimento.

## Abrir no VS Code e executar

1. Extraia a pasta do projeto, se recebeu um arquivo ZIP.
2. Instale o [Node.js](https://nodejs.org/) e o [VS Code](https://code.visualstudio.com/), caso ainda não os tenha. Recomenda-se Node.js 24; as dependências registradas aceitam a linha 20 a partir de 20.19 ou versões a partir de 22.12.
3. No VS Code, escolha **Arquivo > Abrir Pasta** e selecione a pasta `salgado-em-cada-canto`, que contém `package.json`.
4. Abra **Terminal > Novo Terminal** e execute:

```sh
npm install
npm run dev
```

5. Abra o endereço **Local** mostrado no terminal, normalmente `http://127.0.0.1:5173`. A porta pode mudar se estiver ocupada.
6. Edite um arquivo e salve para atualizar a página. Para encerrar o servidor, pressione **Ctrl+C** no terminal.

Se o PowerShell bloquear `npm.ps1`, use `npm.cmd install` e `npm.cmd run dev`. Não é necessário alterar a política do Windows. Não abra `index.html` por duplo clique: o TypeScript precisa ser servido pelo Vite.

## Comandos

| Comando | Finalidade |
|---|---|
| `npm install` | Instalar as dependências do projeto |
| `npm ci` | Repetir a instalação registrada em `package-lock.json` |
| `npm run dev` | Iniciar o ambiente de desenvolvimento |
| `npm run check` | Verificar os tipos do TypeScript |
| `npm run build` | Verificar o TypeScript e gerar o site estático em `dist/` |
| `npm run preview` | Servir o resultado de `dist/`, após o build |

## Organização

```text
salgado-em-cada-canto/
├── index.html                   # Cabeçalho, menu, metadados e rodapé
├── package.json                 # Versão, dependências e comandos
├── package-lock.json            # Versões instaladas
├── src/
│   ├── main.ts                  # Páginas e interações
│   ├── style.css                # Identidade visual e responsividade
│   ├── types.ts                 # Formato dos registros e fotografias
│   ├── data/conteudos.json      # Catálogo editável
│   └── lib/
│       ├── catalog.ts           # Categorias, busca e filtros
│       └── map.ts               # Utilitários de coordenadas para futuras extensões
├── public/
│   ├── bandeira-salgado.png     # Bandeira usada na página inicial
│   └── fotos/                  # Imagens locais e logo
├── docs/
│   ├── CRITERIOS-TAP.md         # Escopo acadêmico e situação das entregas
│   ├── CONTEUDO-AUTORAL.md      # Manutenção, créditos e fontes
│   └── VALIDACAO.md             # Histórico das verificações registradas
└── .github/workflows/deploy.yml # Publicação manual no GitHub Pages
```

O nome da pasta e o identificador técnico do pacote permanecem `salgado-em-cada-canto`; o nome apresentado ao visitante é **Cidade - Salgado em Cada Canto**.

## Navegação

As rotas usam o trecho depois de `#`, permitindo abrir os detalhes diretamente em hospedagem estática.

| Endereço relativo | Página |
|---|---|
| `#/inicio` | Página inicial |
| `#/explorar` | Catálogo completo |
| `#/historia` | História |
| `#/turismo` | Turismo |
| `#/memoria-local` | Memória Local |
| `#/quem-somos` | Equipe e apresentação acadêmica |
| `#/privacidade` | Privacidade |
| `#/mapa` | Onde Encontrar e acesso ao Google Maps |
| `#/conteudo/identificador` | Detalhes de um registro |

## Manutenção do conteúdo

- Edite os registros em `src/data/conteudos.json` e mantenha cada `id` exclusivo.
- As categorias aceitas são `historia`, `turismo` e `memoria-local`.
- Coloque as imagens em `public/fotos/`; no JSON, use `fotos/arquivo.jpg`, sem `public/` no endereço.
- `image` é a capa do cartão e da página. `gallery` contém fotografias adicionais **do mesmo local**. Lugares diferentes devem ter registros separados.
- Use `fit: "contain"` quando a fotografia precisar aparecer inteira.
- A indicação `historical: true` identifica uma imagem histórica; não comprova autoria, fonte ou permissão de uso.
- No campo `body`, cada item corresponde a um parágrafo. Pares de `**` produzem negrito; o conteúdo HTML é escapado.
- Nome, logo, equipe e textos institucionais ficam em `index.html` e `src/main.ts`; cores e fontes ficam em `src/style.css`.

Leia [CONTEUDO-AUTORAL.md](docs/CONTEUDO-AUTORAL.md) antes de incluir ou revisar material. A ausência de avisos de edição na interface não transforma créditos ou permissões desconhecidos em informações confirmadas. Os campos de origem devem continuar fiéis aos registros da equipe.

## Privacidade e serviços externos

O site não possui formulário, login, comentários, análise de visitas ou solicitação de localização. As buscas e os filtros são processados no navegador. Os links do Google Maps abrem o serviço externo somente quando selecionados; a navegação nesse serviço segue sua própria política de privacidade.

A hospedagem pode manter registros técnicos de acesso. Ao publicar, a equipe deve identificar o serviço utilizado e revisar a página de privacidade conforme os recursos efetivamente adotados. A identificação da equipe em Quem Somos não equivale a um formulário ou a uma caixa de mensagens.

## Publicar no GitHub Pages

1. Crie um repositório e envie os arquivos, incluindo `package-lock.json` e `.github/workflows/deploy.yml`.
2. Não envie `node_modules/`, contatos privados nem documentos de autorização.
3. Em **Settings > Pages**, escolha **GitHub Actions** como origem.
4. Em **Actions**, selecione o fluxo de publicação e execute **Run workflow**.
5. Após a conclusão, abra o endereço de implantação e confira a navegação, as fotos e os links diretos.

O fluxo publica os arquivos gerados em `dist/`. A base relativa e as rotas com `#` permitem hospedar o site em uma subpasta. A prévia local não substitui a implantação pública; esta documentação não afirma que uma publicação ou aprovação acadêmica já ocorreu.

## Conferência da entrega

Execute `npm run check` e `npm run build`; depois, use `npm run preview` para conferir:

1. As três categorias, a opção de todos os registros e a combinação de filtro e busca.
2. O estado sem resultados e a limpeza da busca.
3. Os detalhes de cada registro, a atualização direta da rota e o retorno ao catálogo.
4. O carregamento das capas e galerias, inclusive fotografias verticais.
5. O menu no celular e a ausência de rolagem lateral.
6. O foco pelo teclado e o fechamento do menu com Esc.
7. Os links externos do Maps e a indicação de abertura em outra aba.
8. A identificação da equipe, a privacidade e a fidelidade dos créditos exibidos.

O histórico de testes está em [VALIDACAO.md](docs/VALIDACAO.md). O atendimento aos requisitos acadêmicos deve ser acompanhado em [CRITERIOS-TAP.md](docs/CRITERIOS-TAP.md), sem confundir aparência final com comprovação de autoria, implantação ou aprovação.
