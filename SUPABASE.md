# Configurar o painel /admin (Supabase)

O painel em **/admin** deixa a dona da loja cadastrar produtos com foto, descrição, preço,
coleção e categoria. Tudo fica guardado no [Supabase](https://supabase.com) (plano gratuito)
e aparece no site na hora, sem precisar publicar de novo.

Faça uma vez só (uns 10 minutos):

## 1. Criar o projeto

1. Entre em https://supabase.com e crie uma conta (pode ser com o GitHub).
2. Clique em **New project**. Nome: `jardim-mondieu`. Crie uma senha para o banco (guarde-a)
   e escolha a região **South America (São Paulo)**.
3. Espere o projeto ficar pronto (1–2 minutos).

## 2. Criar a tabela e a pasta de fotos

1. No menu da esquerda, abra **SQL Editor → New query**.
2. Copie todo o conteúdo de [`supabase/setup.sql`](supabase/setup.sql), cole e clique em **Run**.
   Isso cria a tabela `produtos`, a pasta de fotos `produtos`, as regras de segurança
   e 6 produtos de exemplo.

## 3. Criar o login da dona da loja

1. Abra **Authentication → Users → Add user → Create new user**.
2. Coloque o e-mail dela e uma senha, marque **Auto Confirm User** e salve.
3. Para ninguém mais criar conta: **Authentication → Sign In / Providers** e desligue
   **Allow new users to sign up**.

> Qualquer usuário que você criar aqui consegue editar os produtos. Crie só para quem cuida da loja.

## 4. Ligar o site ao Supabase

1. Abra **Project Settings → API** (ou o botão **Connect** no topo).
2. Copie o **Project URL** e a chave **anon public**.
3. Cole em [`js/config.js`](js/config.js):

```js
const SUPABASE_URL = "https://xxxxxxxx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOi...";
```

A chave *anon* é pública por natureza: ela só consegue o que as regras do `setup.sql` deixam
(ler produtos ativos). **Nunca** coloque a chave `service_role` no site.

4. Salve, faça commit e push. O Vercel publica sozinho.

## 5. Usar

- Painel: `https://SEU-SITE.vercel.app/admin/` (ou `http://127.0.0.1:5500/admin/` no Live Server).
- **+ Novo produto**: escolha a foto (é reduzida automaticamente), preencha e salve.
- A chave **no site / oculto** tira um produto do ar sem apagar.
- **Ordem no site**: números menores aparecem primeiro.
- Preço vazio aparece como "Consulte".

Enquanto `js/config.js` estiver vazio, o site mostra a lista de exemplo de `js/produtos.js`
e o painel mostra a mensagem "Painel ainda não configurado".

## Limites do plano gratuito

500 MB de banco e 1 GB de fotos — dá para milhares de produtos, já que cada foto fica com
cerca de 150–300 KB. Projetos gratuitos sem nenhum acesso por 7 dias são pausados; basta
entrar no Supabase e clicar em **Restore** (com o site recebendo visitas, isso não acontece).
