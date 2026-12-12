# Guia — publicar o site no Cloudflare Pages

O site é estático (Astro), então o Cloudflare Pages hospeda de graça. O código já
está no GitHub (`redevocare/vocare-site`), então é só conectar.

## Passo a passo

1. Crie uma conta em <https://dash.cloudflare.com> (ou entre na existente).
2. No menu lateral, vá em **Workers & Pages**.
3. Clique em **Create** → aba **Pages** → **Connect to Git**.
4. Autorize o GitHub e selecione o repositório **vocare-site**.
5. Na tela de configuração do build, preencha:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Abra **Environment variables** e adicione uma variável (importante — o Astro 5
   precisa de uma versão recente do Node):
   - Nome: `NODE_VERSION`  ·  Valor: `20`
7. Clique em **Save and Deploy**. Em um ou dois minutos o site fica no ar, numa
   URL como `vocare-site.pages.dev`.

A cada `git push` para a branch `main`, o Cloudflare reconstrói e republica sozinho.

## Domínio próprio (ex.: vocare.org)

1. No projeto do Pages, vá em **Custom domains** → **Set up a domain**.
2. Digite o domínio e siga as instruções. Se o domínio já está na Cloudflare, é
   um clique; se está em outro registrador, o Cloudflare mostra os registros DNS
   para apontar.
3. O certificado HTTPS é emitido automaticamente e de graça.

## Cuidados (os mesmos que resolvemos na Vercel)

- **Não** versione `node_modules` nem `dist` — o `.gitignore` do projeto já cuida
  disso. O Cloudflare instala as dependências sozinho.
- Se o build falhar por versão de Node, confirme a variável `NODE_VERSION = 20`.

## Vercel e Cloudflare ao mesmo tempo?

Não precisa. Você pode manter os dois conectados ao mesmo repositório (ambos
republicam a cada push), mas o normal é escolher um. Se migrar de vez para o
Cloudflare, depois é só apontar o domínio para ele e, se quiser, apagar o projeto
na Vercel.
