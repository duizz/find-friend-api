# Find Friend API

Uma API RESTful para conectar pessoas com pets disponíveis para adoção. Esta aplicação permite que organizações registrem pets e gerenciem processos de adoção, enquanto usuários podem buscar pets com base em vários critérios.

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como parte de um estudo dos **Princípios SOLID** (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion), aplicando essas diretrizes de design de software para criar uma arquitetura limpa, testável e manutenível.

## 🚀 Tecnologias

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Fastify](https://www.fastify.io/)
- [Prisma](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)
- [Vitest](https://vitest.dev/)
- [Zod](https://zod.dev/)

## 💻 Funcionalidades do Projeto

- **Gerenciamento de Organizações**
  - Cadastro de organizações
  - Autenticação com JWT
  - Gerenciamento de perfil

- **Gerenciamento de Pets**
  - Cadastro de pets para adoção
  - Atualização de informações dos pets
  - Marcar pets como disponíveis/adotados

- **Busca de Pets**
  - Busca por cidade
  - Filtros por características (idade, tamanho, ambiente)
  - Suporte a paginação

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. As organizações precisam se autenticar para:
- Cadastrar pets
- Atualizar informações dos pets
- Gerenciar seu perfil

## 🗄️ Schema do Banco de Dados

### Pet
- `id`: Identificador único
- `name`: Nome do pet
- `age`: Idade do pet
- `size`: Tamanho do pet
- `environment`: Preferência de ambiente de vida
- `available`: Status de adoção
- `org_id`: Referência da organização

### Organization
- `id`: Identificador único
- `email`: Email da organização (único)
- `password`: Senha criptografada
- `phone`: Número de contato
- `street`: Rua do endereço
- `number`: Número do endereço
- `neighborhood`: Bairro do endereço
- `zip_code`: CEP do endereço
- `city`: Cidade
- `roles`: Papel do usuário (USER/ADMIN)

## 🚀 Como Começar

### Pré-requisitos
- Node.js
- PostgreSQL
- npm ou yarn

### Instalação

1. Clone o repositório
```bash
git clone <repository-url>
```

2. Instale as dependências
```bash
npm install
```

3. Crie um arquivo .env baseado no .env.example
```bash
cp .env.example .env
```

4. Configure a conexão com o banco de dados no .env
```
DATABASE_URL="postgresql://user:password@localhost:5432/find-friend?schema=public"
```

5. Execute as migrações do banco de dados
```bash
npx prisma migrate dev
```

6. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

## 🧪 Testes

Execute a suíte de testes:
```bash
npm test
```

## 📝 Documentação da API

### Autenticação
- `POST /orgs/register` - Cadastrar uma nova organização
- `POST /orgs/authenticate` - Autenticar organização
- `POST /orgs/refresh` - Renovar token de acesso

### Pets
- `POST /pets/register` - Cadastrar um novo pet
- `GET /pets/search` - Buscar pets com filtros
- `GET /pets/:id` - Obter detalhes do pet
- `GET /pets/city/:city` - Listar pets por cidade

## 📄 Licença

Este projeto está sob a licença MIT.
