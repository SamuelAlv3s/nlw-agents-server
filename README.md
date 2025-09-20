# 🎙️ AI Classroom Assistant

Um assistente inteligente para aulas que permite fazer perguntas sobre o conteúdo de áudio transcrito usando IA.

## ✨ Funcionalidades

- 📝 **Upload de Áudio**: Faça upload de arquivos de áudio das suas aulas
- 🔤 **Transcrição Automática**: Conversão automática de áudio para texto usando Gemini AI
- 🧠 **IA para Perguntas**: Faça perguntas sobre o conteúdo e receba respostas baseadas no contexto
- 🔍 **Busca Semântica**: Encontre informações relevantes usando embeddings vetoriais
- 📚 **Sistema de Salas**: Organize diferentes aulas em salas separadas

## 🛠️ Tecnologias

### Backend
- **Fastify** - Framework web rápido e eficiente
- **TypeScript** - Tipagem estática para JavaScript
- **Drizzle ORM** - ORM moderno com TypeScript
- **PostgreSQL** - Banco de dados relacional com suporte a vetores
- **Zod** - Validação de esquemas e tipos

### IA & ML
- **Google Gemini AI** - Transcrição de áudio e geração de respostas
- **Embeddings** - Busca semântica de conteúdo
- **pgvector** - Armazenamento e busca de vetores no PostgreSQL

### DevOps
- **Drizzle Kit** - Migrações e geração de esquemas

## 🚀 Como executar

1. **Instalar dependências**
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente**
   ```bash
   cp .env.example .env
   # Configure DATABASE_URL e GEMINI_API_KEY
   ```

3. **Executar migrações**
   ```bash
   npm run db:migrate
   ```

4. **Popular banco de dados (opcional)**
   ```bash
   npm run db:seed
   ```

5. **Iniciar servidor**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

- `GET /health` - Status do servidor
- `GET /rooms` - Listar salas
- `POST /rooms` - Criar nova sala
- `GET /rooms/:id/questions` - Perguntas de uma sala
- `POST /rooms/:id/questions` - Fazer pergunta
- `POST /rooms/:id/audio` - Upload de áudio

## 🏗️ Arquitetura

```
src/
├── db/           # Configuração do banco e schemas
├── http/         # Rotas da API
├── services/     # Serviços externos (Gemini AI)
└── server.ts     # Configuração do servidor
```

---
