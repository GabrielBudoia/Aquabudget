# Setup Local — Aquabudget

## Pré-requisitos

| Ferramenta | Versão mínima | Verificar |
|---|---|---|
| Node.js | 20 | `node --version` |
| Java | 17 | `java -version` |
| Maven | 3.8 (ou usar `./mvnw`) | `mvn --version` |
| PostgreSQL | 15 | `psql --version` |
| Git | qualquer | `git --version` |

> **Alternativa ao PostgreSQL:** o backend em modo `dev` usa H2 in-memory — não precisa de PostgreSQL instalado.

---

## 1. Clonar o repositório

```bash
git clone https://github.com/USERNAME/aquabudget.git
cd aquabudget
```

---

## 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Editar `.env` com os valores adequados ao ambiente local. Os campos obrigatórios são:

- `JWT_SECRET` — string aleatória de pelo menos 32 caracteres
- `VITE_API_URL` — manter `http://localhost:8080` para desenvolvimento local

---

## 3. Iniciar o backend

```bash
cd backend

# Com Maven wrapper (recomendado — não requer Maven instalado)
./mvnw spring-boot:run

# Ou com Maven instalado
mvn spring-boot:run
```

O backend fica disponível em `http://localhost:8080`.

- Perfil `dev`: usa H2 in-memory (sem PostgreSQL necessário)
- Perfil `prod`: usa PostgreSQL — definir `SPRING_PROFILES_ACTIVE=prod` no `.env`

---

## 4. Iniciar o frontend

```bash
cd frontend
npm install
npm run dev
```

A app fica disponível em `http://localhost:5173`.

---

## 5. Verificar que tudo funciona

1. Abrir `http://localhost:5173`
2. Registar uma conta
3. Criar um orçamento de teste
4. Exportar para PDF

---

## Comandos úteis

```bash
# Correr testes do backend
cd backend && ./mvnw test

# Lint do frontend
cd frontend && npm run lint

# Build de produção do frontend (gera dist/)
cd frontend && npm run build
```

---

## Resolução de Problemas

**Backend não arranca — porta 8080 ocupada:**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <pid> /F
```

**Frontend não comunica com backend:**
- Verificar que `VITE_API_URL` no `.env` aponta para `http://localhost:8080`
- Verificar que o backend está a correr e que não há erros na consola

**H2 console (modo dev):** `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:aquabudget`
- Username: `sa` | Password: (vazio)
