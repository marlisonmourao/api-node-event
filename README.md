# 🚀 API Node.js - Sistema de Cursos

Uma API robusta e escalável construída com Node.js, Fastify e TypeScript para gerenciamento de cursos e usuários.

## ✨ Características

- **Fastify**: Framework web de alta performance para Node.js
- **TypeScript**: Tipagem estática para maior confiabilidade do código
- **Drizzle ORM**: ORM moderno e type-safe para PostgreSQL
- **JWT Authentication**: Sistema de autenticação seguro
- **Swagger/OpenAPI**: Documentação automática da API
- **Docker**: Containerização completa com PostgreSQL
- **Testes**: Suite de testes com Vitest
- **Validação**: Schema validation com Zod
- **Logging**: Sistema de logs estruturado com Pino

## 🏗️ Arquitetura

```
src/
├── @types/          # Definições de tipos TypeScript
├── database/        # Configuração do banco e schemas
├── hooks/           # Middlewares e hooks do Fastify
├── routes/          # Endpoints da API
├── test/            # Testes e factories
├── util/            # Utilitários e helpers
├── app.ts           # Configuração principal da aplicação
└── server.ts        # Servidor HTTP
```

## 🚀 Começando

### Pré-requisitos

- Node.js 18+ 
- Docker e Docker Compose
- PostgreSQL (opcional, já incluído no Docker)

### Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd api-node-event
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. **Inicie o banco de dados com Docker**
```bash
docker-compose up -d db
```

5. **Execute as migrações**
```bash
npm run db:migrate
```

6. **Popule o banco com dados de exemplo (opcional)**
```bash
npm run db:seed
```

7. **Inicie a aplicação em modo desenvolvimento**
```bash
npm run dev
```

A API estará disponível em `http://localhost:3000`

## 🐳 Docker

### Desenvolvimento
```bash
# Apenas o banco de dados
docker-compose up -d db

# Aplicação completa
docker-compose up
```

### Produção
```bash
# Build e deploy
docker-compose -f docker-compose.yml up --build
```

## 📚 Endpoints da API

### Autenticação
- `POST /login` - Autenticação de usuários

### Cursos
- `POST /courses` - Criar novo curso
- `GET /courses` - Listar todos os cursos
- `GET /courses/:id` - Obter curso por ID

### Documentação
- `/docs` - Interface Swagger/OpenAPI
- `/docs-json` - Especificação OpenAPI em JSON

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test:coverage
```

## 🛠️ Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento com hot-reload
npm run build        # Build para produção
npm run start        # Iniciar aplicação em produção
npm run db:generate  # Gerar novas migrações
npm run db:migrate   # Executar migrações
npm run db:studio    # Abrir Drizzle Studio
npm run db:seed      # Popular banco com dados de exemplo
```

## 🗄️ Banco de Dados

### Schemas

#### Usuários
- `id`: UUID (chave primária)
- `name`: Nome completo
- `email`: Email único
- `password`: Senha criptografada
- `role`: Tipo de usuário (student/manager)

#### Cursos
- `id`: UUID (chave primária)
- `title`: Título único do curso
- `description`: Descrição opcional

### Migrações

```bash
# Gerar nova migração
npm run db:generate

# Executar migrações
npm run db:migrate

# Visualizar schema no Drizzle Studio
npm run db:studio
```

## 🔧 Configuração

### Variáveis de Ambiente

```env
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/desafio
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=3000
```

### TypeScript

O projeto usa TypeScript com configurações estritas:
- Target: ES2022
- Module: ESNext
- Strict mode habilitado
- Source maps para debugging

## 📦 Dependências Principais

### Runtime
- `fastify`: Framework web
- `drizzle-orm`: ORM para PostgreSQL
- `argon2`: Hash de senhas
- `jsonwebtoken`: Autenticação JWT
- `zod`: Validação de schemas

### Desenvolvimento
- `typescript`: Compilador TypeScript
- `vitest`: Framework de testes
- `drizzle-kit`: CLI do Drizzle
- `tsx`: Executor TypeScript para desenvolvimento

## 🚀 Deploy

### Docker
```bash
# Build da imagem
docker build -t api-node-event .

# Executar container
docker run -p 3000:3000 api-node-event
```

### Produção
```bash
# Build
npm run build

# Iniciar
npm start
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique a documentação da API em `/docs`
2. Consulte os logs da aplicação
3. Abra uma issue no repositório

---

**Desenvolvido com ❤️ usando Node.js, Fastify e TypeScript**
