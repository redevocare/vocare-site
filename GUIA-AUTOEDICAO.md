# Guia — membros editarem seus próprios dados por planilha

O site pode ler a lista de membros de uma **planilha do Google** que muitas pessoas
editam. Assim, cada membro atualiza sua própria linha, sem mexer no código.

## Como ligar (uma vez)

1. Abra o arquivo **`membros-para-planilha.csv`** (que te enviei) no Google Sheets:
   no Google Drive, **Novo → Planilha Google**, depois **Arquivo → Importar →
   Upload** e escolha o CSV. Ele já vem com os 94 membros e as colunas certas.
2. Dê acesso de edição às pessoas que vão manter os dados (botão **Compartilhar**).
   - Você decide: compartilhar com pessoas específicas (mais seguro) ou "qualquer
     pessoa com o link pode editar" (mais aberto).
3. Publique a planilha como CSV: **Arquivo → Compartilhar → Publicar na web** →
   escolha a aba, formato **CSV**, clique em **Publicar**. Copie a URL gerada
   (termina em `output=csv`).
4. No arquivo `src/pages/membros.astro`, bem no começo, cole essa URL na linha:
   ```js
   const PLANILHA_CSV_URL = 'COLE_A_URL_AQUI';
   ```
5. Faça `git add . && git commit && git push`. Pronto — o site passa a ler a planilha.

> Enquanto `PLANILHA_CSV_URL` estiver vazio, o site usa o arquivo `membros.json`
> (como está hoje). Ligar a planilha é opcional e reversível.

## As colunas da planilha

| Coluna | O que é |
|---|---|
| `id` | Identificador único (não repita, não mude depois). Usado para links. |
| `nome` | Nome da pessoa. |
| `diretoria` | Escreva `sim` para aparecer destacada na Diretoria Executiva; deixe vazio se não. |
| `edicao` | Edição/turma (ex.: `6ª edição · 2015`). |
| `setor` | Um destes, exatamente, ou vazio: `Setor público`, `Organismos internacionais`, `Terceiro setor`, `Academia`, `Setor privado`. |
| `area` | Área de atuação (texto livre, ex.: `Clima e sustentabilidade`). |
| `uf` | Sigla do estado (ex.: `MG`). É o que posiciona a pessoa no mapa do Brasil. |
| `pais` | Preencha só para quem está fora do Brasil (ex.: `UK`, `Portugal`). |
| `atuacao` | Onde atua (cargo/instituição). |
| `bio` | Mini-bio (aparece ao clicar na pessoa). |
| `foto` | Caminho de uma foto em `public/` (ex.: `/fotosmembros/joao.png`) ou link de imagem. |
| `linkedin` | Link do LinkedIn. |

Regras importantes: mantenha a **primeira linha** (os títulos das colunas) e a
coluna **`id`**. O `setor` precisa ser escrito **igual** a uma das cinco opções,
senão fica sem a etiqueta colorida.

## Como as mudanças aparecem no site

O site é reconstruído automaticamente a cada `git push` (inclusive quando alguém
edita pelo PagesCMS). Mas **editar a planilha sozinho não dispara** uma
reconstrução. Para o site pegar as mudanças da planilha, é preciso reconstruir.
Duas formas:

- **Botão de atualizar (recomendado):** no Cloudflare Pages, vá em **Settings →
  Builds & deployments → Deploy hooks**, crie um hook e copie a URL. Salve essa URL
  como um favorito chamado "Atualizar site". Sempre que quiser publicar o que mudou
  na planilha, abra esse favorito — o site reconstrói em ~1 minuto.
- **Automático (opcional):** dá para agendar essa URL num serviço grátis (ex.:
  cron-job.org) para rodar, por exemplo, uma vez por dia. Aí as mudanças da planilha
  aparecem sozinhas todo dia.

## O que considerar (com franqueza)

- Quem tiver acesso de edição à planilha pode editar **qualquer** linha, não só a
  própria — não há uma "senha por pessoa". É o jeito mais simples para muita gente
  editar; se precisar de mais controle, a alternativa é cada um usar o PagesCMS com
  conta própria.
- As mudanças da planilha aparecem **após uma reconstrução**, não na hora.
- Se a planilha estiver fora do ar na hora de reconstruir, o site usa com segurança
  a última versão do `membros.json`, sem quebrar.

## E o mapa?

O mapa do Brasil na página de membros se preenche a partir da coluna `uf`, e o
bloco "No exterior" a partir da coluna `pais`. Então, quanto mais gente preencher
estado/país na planilha, mais completo o mapa fica.
