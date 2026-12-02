# Meu Bolso

App de controle financeiro pessoal feito com React Native (Expo) e Supabase.
Dá pra registrar receitas e despesas, ver o saldo do mês e gerar um relatório em PDF.

## O que o app faz

- Login, cadastro e recuperação de senha
- Saldo atual, total de receitas e de despesas
- Lista de movimentações com filtro (todas, receitas, despesas)
- Cadastrar, editar e excluir transações, com categoria, data e observação
- Relatório em PDF para compartilhar ou imprimir
- Perfil com foto, troca de nome e de senha

## Rodando

Precisa ter o Node instalado e o app Expo Go no celular (ou um emulador).

```bash
npm install
cp .env.example .env   # e preencher com os dados do Supabase
npx expo start
```

Depois é só ler o QR code com o Expo Go. Para abrir no navegador: `npm run web`.

Se mudar alguma coisa no `.env`, reinicia com `npx expo start -c` pra limpar o cache.

## Banco de dados

O app usa duas tabelas (`categorias` e `transacoes`) e um bucket `avatars` para as fotos.
O script em [`supabase/schema.sql`](supabase/schema.sql) cria tudo, inclusive as políticas
de acesso, então cada usuário só enxerga as próprias transações.

## Estrutura

```
app/
  index.js              login
  register.js           cadastro
  (app)/                telas que precisam de login
    home.js
    add-transaction.js
    edit-transaction.js
    profile.js
src/
  components/           botões, inputs, cards, formulário de transação
  constants/theme.js    cores e espaçamentos
  context/              sessão do usuário
  services/             chamadas ao Supabase e geração do PDF
  utils/                formatação, validação e alertas
```
