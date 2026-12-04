# Jardim Mon Dieu! — site

Site estático (HTML, CSS e JavaScript puro) para divulgar os acessórios da marca **Jardim Mon Dieu!**.
Não precisa de build: é só abrir o `index.html` ou publicar a pasta.

## Estrutura

```
index.html          página única (início, a marca, coleções, produtos, encomendas)
admin/              painel para cadastrar produtos, fotos e preços (/admin)
css/style.css       cores, fontes e layout
js/config.js        chaves do Supabase (onde ficam os produtos do painel)
js/produtos.js      coleções, WhatsApp, Instagram e produtos de exemplo
js/main.js          filtros, cartões e links do WhatsApp
supabase/setup.sql  cria tabela, pasta de fotos e regras de segurança
img/logo.svg        logo (também usado como favicon)
```

## Painel de produtos (/admin)

A dona da loja entra em `/admin` com e-mail e senha e cadastra cada produto com foto,
descrição, preço, coleção e categoria. As mudanças aparecem no site na hora.
Para configurar (uma vez só), siga o [SUPABASE.md](SUPABASE.md).

Enquanto o Supabase não estiver configurado, o site mostra os produtos de exemplo de
`js/produtos.js`. Coleções, WhatsApp e Instagram continuam sendo editados nesse arquivo.

## Rodar localmente

No VS Code, clique com o botão direito em `index.html` → **Open with Live Server**
(ou rode `npx serve .` no terminal).

## Publicar no Vercel

1. Em https://vercel.com, clique em **Add New → Project** e importe este repositório do GitHub.
2. Framework Preset: **Other**. Não precisa de comando de build nem de pasta de saída.
3. Clique em **Deploy**. A cada `git push`, o Vercel publica a nova versão sozinho.

## Paleta

| Cor | Hex |
|---|---|
| Mostarda | `#E3A72F` |
| Mostarda clara | `#F2C14E` |
| Carmim | `#A3161F` |
| Folha | `#2F3B1F` |
| Creme | `#FBF6EC` |
| Tinta (texto) | `#3A2414` |

Fontes: Caveat (manuscrita), Fraunces (títulos) e Nunito (texto), do Google Fonts.
