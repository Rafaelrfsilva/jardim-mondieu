# Jardim Mon Dieu! — site

Site estático (HTML, CSS e JavaScript puro) para divulgar os acessórios da marca **Jardim Mon Dieu!**.
Não precisa de build: é só abrir o `index.html` ou publicar a pasta.

## Estrutura

```
index.html        página única (início, a marca, coleções, produtos, encomendas)
css/style.css     cores, fontes e layout
js/produtos.js    CATÁLOGO: produtos, coleções, WhatsApp e Instagram
js/main.js        filtros, cartões e links do WhatsApp
img/logo.svg      logo (também usado como favicon)
```

## Como editar os produtos

Abra `js/produtos.js` e altere a lista `PRODUTOS`. Para usar foto real:

1. Coloque a foto em `img/produtos/` (ex.: `img/produtos/brinco-peixe.jpg`, de preferência quadrada).
2. No produto, preencha `imagem: "img/produtos/brinco-peixe.jpg"`.

Sem foto, o site desenha uma ilustração com a cor definida em `cor`.
Preencha `preco` (ex.: `"R$ 89,00"`) ou deixe vazio para mostrar "Consulte".
O botão "Quero esta" abre o WhatsApp com o nome da peça já escrito.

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
