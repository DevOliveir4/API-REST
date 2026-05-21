# API REST com Node.js, Express e TypeScript

Este é um projeto desenvolvido para praticar e aplicar os conceitos de criação de **APIs REST** utilizando o ecossistema do **Node.js**, **Express**, **TypeScript** e **Zod**. O projeto faz parte dos ensinamentos da trilha Full Stack da **Rocketseat**.

---

## 🚀 Tecnologias Utilizadas

- **[Node.js](https://nodejs.org/)** - Ambiente de execução JavaScript/TypeScript.
- **[Express](https://expressjs.com/)** - Framework web rápido, flexível e minimalista.
- **[TypeScript](https://www.typescriptlang.org/)** - Superset do JavaScript que adiciona tipagem estática.
- **[Zod](https://zod.dev/)** - Biblioteca de declaração e validação de esquemas em TypeScript.
- **[TSX](https://github.com/privatenumber/tsx)** - Executor rápido de TypeScript que recarrega automaticamente em ambiente de desenvolvimento.

---

## 🛠️ Recursos e Funcionalidades

- **Tratamento de Erros Global**: Um middleware centralizado para capturar erros customizados (`AppError`) e erros de validação (`ZodError`).
- **Validação de Dados**: Validação estrita do corpo das requisições usando esquemas do **Zod**.
- **Extensão de Tipos do Express**: Customização dos tipos globais do Express para incluir propriedades personalizadas na requisição, como `user_id` de forma tipada.
- **Estruturação Organizada**: Divisão limpa de responsabilidades entre Rotas, Controllers, Middlewares, Tipagens e Utilitários.

---

## 📁 Estrutura de Pastas

```text
├── src/
│   ├── controllers/         # Regras de negócio da aplicação
│   │   └── ProductsControlle.ts
│   ├── middlewares/         # Middlewares intermediários da requisição
│   │   └── myMiddleware.ts
│   ├── routes/              # Definições de rotas agrupadas
│   │   ├── index.ts
│   │   └── productsRoutes.ts
│   ├── types/               # Extensões de definições de tipos para TypeScript
│   │   └── request.d.ts
│   ├── utils/               # Utilitários e classes de erro personalizadas
│   │   └── AppError.ts
│   └── server.ts            # Arquivo de entrada do servidor
├── package.json             # Dependências e scripts do projeto
├── tsconfig.json            # Configuração do TypeScript
└── .gitignore               # Arquivos a serem ignorados pelo Git
```

---

## ⚡ Como Rodar o Projeto Locally

### 1. Clonar o repositório
```bash
git clone https://github.com/DevOliveir4/API-REST.git
cd "API REST"
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Executar o servidor de desenvolvimento
```bash
npm run dev
```
O servidor será iniciado na porta **3333**:
```bash
Server is running on port 3333
```

---

## 🛣️ Rotas da API

### **Produtos**

#### `GET /products`
Retorna uma lista de produtos (atualmente simulando paginação).
- **Parâmetros de Consulta (Query Params)**:
  - `page` (opcional): Número da página.
  - `limit` (opcional): Quantidade de itens por página.
- **Exemplo de URL**: `http://localhost:3333/products?page=1&limit=10`

#### `POST /products`
Cria um novo produto com validação dos dados recebidos no corpo (body).
- **Middleware**: Injeta automaticamente um `user_id` ("123456") na requisição.
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "name": "Teclado Mecânico",
    "price": 299.90
  }
  ```
- **Regras de Validação (Zod)**:
  - `name`: String obrigatória, mínimo de 6 caracteres (sem espaços vazios nas extremidades).
  - `price`: Número positivo obrigatório.
- **Resposta (201 Created)**:
  ```json
  {
    "name": "Teclado Mecânico",
    "price": 299.9,
    "user_id": "123456"
  }
  ```

---

## 🛡️ Tratamento de Erros

A API possui tratamento nativo para:
1. **Erro de Validação (Zod)**: Retorna status `400` com os detalhes dos campos incorretos.
2. **Erro Customizado (`AppError`)**: Retorna status customizado (padrão `400`) e a mensagem definida.
3. **Erros Internos**: Qualquer outro tipo de falha inesperada no servidor retorna status `500`.
