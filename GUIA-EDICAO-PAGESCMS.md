# Guia — editar o site pela interface (PagesCMS)

O site agora tem um painel de edição visual, o **PagesCMS**, que funciona por cima
do GitHub. Quem edita não precisa mexer em código: preenche formulários e salva, e
o site republica sozinho.

## Como entrar

1. Acesse <https://app.pagescms.org> e entre com a conta do **GitHub**.
2. Autorize o acesso ao repositório **vocare-site**.
3. Pronto — aparece o painel com todas as seções editáveis.

> Quem pode editar: qualquer pessoa que você adicionar como colaborador do
> repositório no GitHub (em **Settings → Collaborators**). Para a equipe central
> (você e mais algumas pessoas), isso é o ideal. Para "cada pessoa editar o
> próprio perfil", veja o arquivo `GUIA-AUTOEDICAO.md`.

## O que dá para editar

O painel tem estas seções:

- **Edições do programa** — cada edição do Ela Hoje. Para **adicionar uma edição
  nova**, clique em "+", preencha ano, título, status e, quando as inscrições
  abrirem, cole o **Link do formulário de inscrição**. Com o status em "Inscrições
  abertas" e o link preenchido, o aviso do topo e o botão "Inscreva-se" passam a
  apontar para o formulário automaticamente.
- **Participantes, mentoras e professoras** — as pessoas de cada turma.
- **Conteúdos (blog)** — posts, com imagem de capa e autor.
- **Livro** — título, descrição, capa e links. Mude o status para "Disponível"
  quando lançar.
- **Membros da rede** — a lista de membros da Vocare. Cada membro tem um checkbox
  **Diretoria executiva**: marque e a pessoa aparece destacada no topo da página
  de membros. Também dá para editar setor, área, UF, bio e foto.
- **Destaques da rede** — as notícias (livro lançado, aprovação em concurso, etc.).
  Para **citar uma pessoa dentro do texto**, escreva `[[id-do-membro]]` no meio da
  frase — o site troca por nome da pessoa, já como link para o perfil dela. O `id`
  é o mesmo que aparece na seção Membros (ex.: `8-waleska-nayara-silva-ribeiro`).
  Exemplo: `A integrante [[8-waleska-nayara-silva-ribeiro]] lançou um livro.`
  Os cards de destaque também têm botões de **curtir** e **compartilhar**. (A
  curtida fica salva no aparelho de quem clicou; um placar somado entre todo mundo
  precisaria de um complemento — posso configurar depois, se quiser.)
- **Linha do tempo** — os projetos e marcos da Vocare, por período.
- **Parceiros e apoiadores** — logos de quem apoia.
- **Avisos da home** — a barra de avisos no topo da página inicial da Vocare.

## Fotos

Ao editar um campo de imagem (foto, capa, logo), o painel deixa você enviar o
arquivo direto. As imagens enviadas pelo painel vão para a pasta `public/uploads`.
As fotos que já existem (membros, galeria) continuam funcionando normalmente.

## Um detalhe sobre a galeria do programa

As fotos da galeria de cada edição ficam em `src/galeria/<ano>/` e **não** são
gerenciadas pelo PagesCMS (são tratadas de forma especial pelo site). Para
adicionar fotos à galeria, continue colocando os arquivos nessa pasta pelo GitHub
ou pelo computador, como você já faz.

## Importante: o site republica sozinho

Toda vez que alguém salva uma edição no PagesCMS, ele faz um commit no GitHub, e o
Cloudflare (ou a Vercel) reconstrói o site automaticamente. A mudança aparece no ar
em um ou dois minutos.
