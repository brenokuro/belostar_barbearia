# Belostar Digital 💈

O **Belostar Digital** é uma plataforma premium completa desenvolvida especificamente para a **Barbearia Belostar** de Balneário Camboriú - SC. O projeto consiste em um site público de alta conversão, um assistente interativo de agendamento online com prevenção de conflitos em tempo real, e um painel de controle administrativo integrado com CRM, fidelidade (Belostar Club), controle financeiro (entradas/saídas/lucro líquido) e relatórios de comissões da equipe.

---

## 🛠️ Stack Tecnológica

- **Frontend**: React.js, Vite, TypeScript, Tailwind CSS, Zustand, Axios, React Router v6, React Hook Form + Zod.
- **Backend**: Node.js, Express.js, TypeScript, Prisma ORM, JWT, bcryptjs, Helmet, CORS, Rate Limit.
- **Banco de Dados**: PostgreSQL.
- **Ambiente**: Docker, Docker Compose.
- **Testes**: Vitest.

---

## 🚀 Como Executar o Projeto

Você pode rodar todo o ambiente (Banco, API e Frontend) de forma automatizada usando **Docker Compose**, ou executar cada módulo localmente para desenvolvimento.

### Opção 1: Execução Completa via Docker (Recomendado)

Certifique-se de possuir o [Docker](https://www.docker.com/) instalado em sua máquina.

1. **Inicie os containers**:
   Na raiz do projeto, execute o comando:
   ```bash
   docker compose up --build
   ```
   *Este comando subirá:*
   - O banco PostgreSQL na porta `5432`
   - O backend Node.js na porta `3000`
   - O frontend React servido pelo Nginx na porta `8080` (Acesse: [http://localhost:8080](http://localhost:8080))

2. **Gerar as Migrations e popular o Banco**:
   Com os containers rodando, abra outro terminal e execute:
   ```bash
   docker exec -it belostar-backend npx prisma db push
   docker exec -it belostar-backend npm run prisma:seed
   ```

---

### Opção 2: Execução Local (Desenvolvimento)

#### Passo 1: Configurar Banco de Dados PostgreSQL
Você precisará de uma instância ativa do PostgreSQL rodando localmente ou em nuvem.
1. Crie um banco de dados chamado `belostar`.
2. Configure o arquivo `.env` na raiz do projeto conforme o seu acesso local. Exemplo:
   ```env
   PORT=3000
   DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/belostar?schema=public"
   JWT_SECRET="belostar-super-secret-key-2026-precision-style!"
   JWT_REFRESH_SECRET="belostar-refresh-secret-key-2026-artists-choice!"
   FRONTEND_URL="http://localhost:5173"
   API_URL="http://localhost:3000/api"
   ```

#### Passo 2: Executar o Backend localmente
1. Acesse o diretório `/backend`:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Execute as migrations do Prisma:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Execute o Seed para popular os dados padrões:
   ```bash
   npm run prisma:seed
   ```
5. Inicie o servidor em modo de desenvolvimento (hot reload):
   ```bash
   npm run dev
   ```
   A API estará escutando em `http://localhost:3000/api`.

#### Passo 3: Executar o Frontend localmente
1. Acesse o diretório `/frontend`:
   ```bash
   cd ../frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Execute o servidor de desenvolvimento do Vite:
   ```bash
   npm run dev
   ```
   O frontend estará acessível em `http://localhost:5173`.

---

## 🔑 Credenciais Administrativas Padrão (Seed)

O script de seed pré-popula o banco de dados com os serviços oficiais da Belostar, horários padrões de funcionamento e um usuário administrador para acesso ao painel:

- **E-mail**: `admin@belostar.com.br`
- **Senha**: `BelostarAdmin2026!`

*Nota: Também são criados dados demonstrativos de faturamento, comissões de barbeiros e clientes no CRM para enriquecer a experiência inicial no Dashboard.*

---

## 🧪 Executando Testes

Os testes unitários validam as regras de negócio críticas (como sobreposição e conflito de horários de agendamento de barbeiros e conversões de tempo).

Para executar os testes:
1. Acesse a pasta `/backend`:
   ```bash
   cd backend
   ```
2. Execute o comando:
   ```bash
   npm run test
   ```

---

## 🗺️ Documentação Principal da API REST (`/api`)

Abaixo estão expostas as principais rotas da API:

### Módulo de Autenticação (`/api/auth`)
* `POST /auth/login`: Realiza login. Corpo: `{ "email": "", "password": "" }`
* `GET /auth/me`: Retorna dados do usuário conectado (Requer Header `Authorization: Bearer <TOKEN>`)

### Módulo de Serviços (`/api/services`)
* `GET /services`: Retorna lista de serviços ativos.
* `POST /services`: Cria um novo serviço (Requer perfil ADMIN/MANAGER).

### Módulo de Barbeiros (`/api/barbers`)
* `GET /barbers`: Retorna lista de barbeiros e os serviços que cada um executa.
* `POST /barbers`: Cadastra profissional (Requer perfil ADMIN/MANAGER).

### Módulo de Agendamentos & Disponibilidade (`/api/appointments`)
* `GET /availability`: Consulta horários livres. Query Params: `?barberId=<ID>&date=YYYY-MM-DD&serviceId=<ID>`. Retorna um array de strings `["09:00", "09:30", ...]`.
* `POST /appointments`: Cria agendamento. Corpo:
  ```json
  {
    "customer": {
      "name": "Nome do Cliente",
      "phone": "(47) 99988-7766"
    },
    "barberId": "uuid-do-barbeiro",
    "serviceId": "uuid-do-servico",
    "date": "YYYY-MM-DD",
    "startTime": "HH:MM"
  }
  ```
* `PATCH /appointments/:id/status`: Altera status (PENDING, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW).
  *(Ao marcar como COMPLETED, gera automaticamente a entrada no caixa financeiro e a comissão de 50% para o barbeiro no banco).*

### Módulo Financeiro & CRM (`/api/financial` & `/api/customers`)
* `GET /financial/summary`: Retorna faturamento diário, mensal, ticket médio, serviço destaque e barbeiro destaque do período (Requer perfil ADMIN/MANAGER).
* `GET /financial/commissions`: Relatório de comissão acumulada por profissional no período (Requer perfil ADMIN/MANAGER).
* `GET /customers`: Listagem da carteira do CRM com dados consolidados.
* `GET /customers/:id`: Detalhes completos do cliente, observações do barbeiro, total gasto e extrato de pontos.

---

## 📞 WhatsApp & Redes Sociais Integradas

Na área pública, a integração com canais digitais é otimizada para alta conversão:
- **Agendamento Completo**: Ao concluir o agendamento no site, o cliente visualiza um ticket de comprovante e tem um link direto para "Enviar Comprovante WhatsApp", gerando uma mensagem pré-preenchida para o WhatsApp da Belostar `(47) 99244-1244`.
- **Botão Flutuante**: Posicionado no canto inferior direito para acesso rápido ao Linktree / Instagram oficial da marca.
