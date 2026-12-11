# nexora-ai

Plataforma inteligente de gestão empresarial, desenvolvida com agentes de IA,
automação e análise de dados para otimizar processos e apoiar decisões
estratégicas.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Banco local

O PostgreSQL 19.0 roda em Docker. As credenciais ficam no arquivo local `.env.development`, ignorado pelo Git.

```bash
docker compose up -d
docker compose ps
docker compose down
```

O banco fica disponível em `localhost:5432`; `DATABASE_URL` está definido em `.env.development`.
