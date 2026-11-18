# Academia App — Atividade de validação com React Hook Form e Supabase

Aplicação React/Vite desenvolvida para a atividade prática de **Validação de Formulários e Tratamento de Erros**. O projeto refatora login e cadastro com React Hook Form, Zod e `zodResolver`, adiciona o fluxo protegido de registros e documenta constraint e RLS no Supabase.

## Tecnologias

- React e Vite;
- React Router;
- React Hook Form;
- Zod e `@hookform/resolvers`;
- Supabase Auth e Supabase Client;
- Context API;
- PostgreSQL, constraint e Row Level Security.

## Rotas

| Rota | Página | Acesso |
| --- | --- | --- |
| `/login` | Login validado | Público |
| `/registro` | Cadastro validado | Público |
| `/registros` | Listagem de registros | Autenticado |
| `/registros/novo` | Novo registro | Autenticado |

## Como executar

```bash
npm install
cp .env.example .env
npm run dev
```

O `.env.example` já contém a URL e a chave **publishable** do projeto gratuito `academia-app`. O cliente também possui esses valores públicos como fallback, portanto o projeto funciona após o clone mesmo sem criar manualmente o `.env`. Nunca coloque secret key, service role key, senha ou outro segredo no repositório. O schema já foi executado no projeto Supabase e permanece documentado em `supabase/schema.sql`.

O login e os registros usam o Supabase real. Para criar uma conta, acesse `/registro`; dependendo da configuração de confirmação de e-mail do projeto, será necessário confirmar o endereço antes do primeiro login.

## Etapa 5 — validação no banco

O arquivo `supabase/schema.sql` cria a tabela `records`, a constraint `records_title_length`, a política de leitura própria e a política de inserção com `WITH CHECK (auth.uid() = user_id)`. O teste fora do formulário é:

```sql
insert into public.records (user_id, title) values (auth.uid(), 'x');
```

Esse comando deve ser rejeitado pela constraint, pois o título tem menos de três caracteres. Uma tentativa de inserir registro com `user_id` de outro usuário deve ser rejeitada pela política RLS de inserção.

## Respostas às perguntas

### 1. Qual é a vantagem de utilizar o React Hook Form em relação a controlar cada campo com `useState`?

O React Hook Form centraliza o gerenciamento do formulário, reduz o estado manual e evita re-renderizações desnecessárias a cada tecla. Ele também oferece integração direta com validação, estado de envio, erros e valores, deixando os componentes mais simples do que uma implementação baseada em vários estados controlados.

### 2. Qual é o papel do Zod e do `zodResolver`?

O Zod descreve e executa as regras de validação em schemas tipados, como formato de e-mail, tamanho mínimo e confirmação de senha. O `zodResolver` conecta o schema ao React Hook Form, convertendo os erros do Zod para o formato usado em `formState.errors`.

### 3. Por que a validação no front-end não é suficiente para garantir a segurança dos dados?

O código do navegador pode ser alterado ou contornado pelo usuário. Por isso, as regras de segurança precisam ser repetidas no servidor e no banco de dados, usando autenticação, constraints e políticas RLS. A validação no front-end melhora a experiência, mas não é uma barreira de segurança.

### 4. Qual é a diferença entre um erro de validação do formulário e um erro devolvido pelo Supabase?

O erro de validação do formulário ocorre antes do envio, quando os dados não atendem ao schema local. O erro do Supabase ocorre depois da requisição, quando Auth, RLS, constraints ou outras regras do servidor rejeitam a operação. A aplicação transforma os erros técnicos do Supabase em mensagens amigáveis para o usuário.

### 5. Por que o login deve exibir uma mensagem genérica para credenciais inválidas?

Uma mensagem genérica evita revelar se determinado e-mail está cadastrado. Informar que apenas a senha está errada, por exemplo, poderia ajudar alguém a descobrir contas existentes. A interface usa a mensagem “Não foi possível entrar. Confira o e-mail e a senha.”

### 6. Qual é a função das constraints e do `WITH CHECK` do RLS?

A constraint impõe uma regra diretamente no banco, como o tamanho permitido para o título, independentemente do formulário usado. O `WITH CHECK` do RLS valida cada linha inserida ou alterada e, neste projeto, garante que o `user_id` do registro seja igual ao usuário autenticado. Assim, um usuário não consegue inserir dados em nome de outra conta.

## Verificações

```bash
npm run build
npm run lint
```

## Referências

- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
