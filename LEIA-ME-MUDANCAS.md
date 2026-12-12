# O que mudou nesta atualização

## Correções
- **Bug de build corrigido:** uma foto da galeria de 2026 tinha o caractere `#` no
  nome, o que quebrava a geração do site. Renomeada.
- **Logos da Vocare:** os caminhos estavam sem a `/` inicial e sumiam nas páginas
  internas. Corrigidos (header, hero e rodapé).

## Novidades no site
- **Diretoria executiva:** cada membro tem um campo `diretoria`. Quem está marcado
  aparece destacado no topo da página de membros. (Pedro Cachina está como exemplo.)
- **Destaques da rede:** nova seção na página de membros, com cards de conquistas
  (livros, aprovações…). Um destaque pode citar pessoas, e o nome vira link para o
  perfil da pessoa.
- **Mapa dos membros:** mosaico clicável do Brasil por estado (com contagem) e lista
  de países no exterior. Clicar filtra os membros. Preenche a partir das colunas
  `uf` e `pais`.
- **Linha do tempo:** nova página `/linha-do-tempo` com os projetos e marcos da
  Vocare, por período.
- **Página do livro:** nova página `/elahojeamanha/livro`, pronta para receber capa,
  descrição e links quando o livro sair.
- **Link do formulário nas edições:** cada edição tem um campo `formularioUrl`.
  Com a edição "aberta" e o link preenchido, o aviso do topo e o botão "Inscreva-se"
  apontam para o formulário.

## Edição fácil
- **PagesCMS** configurado (`.pages.yml`): painel web para editar edições, membros,
  destaques, linha do tempo, livro, conteúdos, parceiros e avisos. Veja
  **`GUIA-EDICAO-PAGESCMS.md`**.
- **Autoedição por planilha:** os membros podem ser lidos de uma planilha do Google
  que muita gente edita. Veja **`GUIA-AUTOEDICAO.md`** e o arquivo
  `membros-para-planilha.csv`.

## Publicação
- **`GUIA-CLOUDFLARE.md`** — como publicar no Cloudflare Pages.

## Guias incluídos
- `GUIA-EDICAO-PAGESCMS.md` — editar o site pelo painel.
- `GUIA-AUTOEDICAO.md` — membros editarem seus dados por planilha.
- `GUIA-CLOUDFLARE.md` — publicar no Cloudflare.
