# Rede Vocare + Ela Hoje, Eu Amanhã — site

Projeto Astro único, com **duas zonas** de identidade visual independente:

- **Vocare** (institucional) — vive na raiz: `/` e `/rede`.
- **Ela Hoje, Eu Amanhã** (programa) — vive em `/elahojeamanha/*`, com cara própria.

As duas zonas usam layouts e folhas de estilo separados, então os visuais não se
misturam. A Vocare linka para o programa; o programa linka de volta para a Vocare.

## Rodar localmente

Requer Node.js 18.20+ (ou 20+).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview
```

## Onde editar cada coisa

| Quero mudar… | Arquivo |
|---|---|
| **Cores/fontes da Vocare** | `src/styles/vocare.css` |
| **Cores/fontes do programa** | `src/styles/programa.css` |
| Home da Vocare | `src/pages/index.astro` |
| Página de membros da Vocare | `src/pages/membros.astro` |
| **Adicionar um membro** | editar `src/data/membros.json` |
| Home do programa | `src/pages/elahojeamanha/index.astro` |
| Página de apoio/patrocínio | `src/pages/elahojeamanha/apoie.astro` |
| **Publicar um artigo** | criar `src/content/historias/nome.md` |
| **Adicionar uma edição** | criar `src/content/edicoes/2027.md` |
| **Adicionar uma participante** | criar `src/content/participantes/nome.md` |
| Parceiros | `src/data/parceiros.json` |
| Modelo de dados (schemas) | `src/content.config.ts` |

## Estrutura das zonas

- Layout da Vocare: `src/layouts/VocareBase.astro` (usa `VocareHeader`/`VocareFooter`).
- Layout do programa: `src/layouts/ProgramaBase.astro` (usa `ProgramaHeader`/`ProgramaFooter`).
- Imports usam aliases (`@layouts`, `@components`, `@styles`) definidos em `tsconfig.json`.

## Publicação

Como o programa vive num caminho (`/elahojeamanha`) do mesmo domínio, tudo é
**um único deploy**. Veja `GUIA-PUBLICACAO.md`. O domínio final aponta para a
raiz; o programa fica acessível em `seudominio.com/elahojeamanha`.

## Próximos passos

- Enviar a apresentação institucional da Vocare para dar corpo à raiz e à rede.
- Colocar logo e ilustrações reais da marca do programa.
- Trocar `site` em `astro.config.mjs` pela URL final.

## Como adicionar fotos das pessoas

As fotos ficam na pasta `public/` e são referenciadas por um caminho que começa com `/`.

- **Membros da Vocare:** salve a imagem em `public/membros/` (ex.: `waleska-ribeiro.jpg`)
  e, em `src/data/membros.json`, adicione na pessoa: `"foto": "/membros/waleska-ribeiro.jpg"`.
- **Participantes / mentoras / professoras:** salve em `public/participantes/` e, no arquivo
  `src/content/participantes/nome.md`, adicione no cabeçalho: `foto: "/participantes/giovana-leme.jpg"`.
- **Logo do programa:** substitua `public/programa/logo-ela-hoje.svg` pelo arquivo oficial.

Use imagens **quadradas** (ex.: 400×400px), porque os avatares são redondos. Sem `foto`,
aparecem as iniciais coloridas automaticamente.

## Membros e edições

Na página de membros (`/membros`), as pessoas são agrupadas por **edição** e cada cartão
mostra **setor** e **estado (UF)** como etiquetas. Para isso, preencha em cada membro no
`src/data/membros.json` os campos `edicao` (ex.: "2019"), `setor` e `uf` (ex.: "MG").
Membros sem `edicao` aparecem juntos no grupo "Membros da rede".
