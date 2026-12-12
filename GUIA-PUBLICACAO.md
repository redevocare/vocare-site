# Guia de publicação — Ela Hoje, Eu Amanhã

Este site é estático (gerado pelo Astro), então pode ser hospedado de graça. Abaixo,
o caminho recomendado e duas alternativas. Todos partem do mesmo ponto: o código
num repositório no GitHub.

---

## Passo 0 — Colocar o código no GitHub (uma vez só)

1. Crie uma conta em <https://github.com> (se ainda não tiver).
2. Crie um repositório novo, vazio, chamado por exemplo `ela-hoje-site`.
3. Na pasta do projeto, no terminal:

   ```bash
   git init
   git add .
   git commit -m "Primeira versão do site"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/ela-hoje-site.git
   git push -u origin main
   ```

A partir daqui, toda vez que você fizer `git push`, o site publicado se atualiza
sozinho (nos passos abaixo).

> Antes de publicar, abra `astro.config.mjs` e troque o valor de `site` pela URL
> final do site. Isso melhora o SEO e evita links quebrados.

---

## Opção A — Vercel (recomendada, mais simples)

1. Entre em <https://vercel.com> e faça login com a conta do GitHub.
2. Clique em **Add New → Project** e selecione o repositório `ela-hoje-site`.
3. A Vercel detecta o Astro automaticamente. Deixe as configurações como estão:
   - Framework: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Clique em **Deploy**. Em cerca de um minuto o site está no ar, numa URL como
   `ela-hoje-site.vercel.app`.

Cada `git push` para a branch `main` republica o site automaticamente.

---

## Opção B — Netlify

1. Entre em <https://netlify.com> e faça login com o GitHub.
2. **Add new site → Import an existing project** e escolha o repositório.
3. Configure (o Netlify normalmente já sugere):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Clique em **Deploy**. A URL sai como `nome-do-site.netlify.app`.

---

## Opção C — Cloudflare Pages

1. Entre em <https://pages.cloudflare.com> e conecte o GitHub.
2. **Create a project** e selecione o repositório.
3. Configure:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Save and Deploy**.

---

## Usar um domínio próprio (ex.: elahojeamanha.org)

1. Registre o domínio (Registro.br para `.org.br`/`.com.br`, ou Namecheap/Google
   para `.org`/`.com`).
2. Nas três plataformas acima, procure **Domains** (ou **Custom domain**) nas
   configurações do projeto e siga as instruções para apontar o domínio.
   Normalmente é adicionar um registro `CNAME` (ou `A`) no painel do seu domínio.
3. O certificado HTTPS é emitido automaticamente e de graça pela plataforma.

Depois de configurar o domínio, lembre de atualizar `site` em `astro.config.mjs`
com a URL final e dar um novo `git push`.

---

## Checklist rápido antes de divulgar

- [ ] `site` em `astro.config.mjs` está com a URL final.
- [ ] O selo de status no topo mostra a fase certa da edição atual.
- [ ] O botão de WhatsApp em `/apoie` aponta para o número correto.
- [ ] E-mail e redes no rodapé estão certos.
- [ ] Testou a home no celular (o layout é responsivo, mas vale conferir).
- [ ] Revisou os textos (a apresentação tinha "representatativas" e
      "multidisiplinar" com erros de digitação — não repita no site).

---

## Fluxo do dia a dia (depois de publicado)

Para adicionar uma história, uma participante ou uma edição, você edita/cria os
arquivos de conteúdo (veja o `README.md`), faz `git push`, e o site republica
sozinho. Nenhum passo manual de publicação é necessário.
