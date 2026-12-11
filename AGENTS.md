# Nexora IA

O Nexora IA é um auditor inteligente de compras. A plataforma trabalha junto aos sistemas que o restaurante já utiliza e transforma notas fiscais, pedidos de compra e histórico de preços em evidências para apoiar o gestor.

## Produto

- Identificar variações de preços, diferenças entre pedido e nota fiscal, padrões de consumo e oportunidades de negociação com fornecedores.
- Mostrar contexto, documentos de origem e evidências para cada achado. Não acusar fornecedores de irregularidade sem evidências.
- A plataforma recomenda e informa; o gestor decide. Não realizar compras automaticamente.
- Apresentar valores ou fornecedores fictícios como dados de demonstração, nunca como dados reais.
- Construir a experiência em torno da auditoria e inteligência de compras, sem tentar substituir o sistema de gestão do restaurante.

## Stack e idioma

- Aplicação web construída com Next.js e React.
- Interface e conteúdo voltados ao português do Brasil.
- Manter a interface responsiva para desktop e dispositivos móveis.

## Testes E2E

- Toda rota deve ter ao menos um teste E2E que a acesse por HTTP através do servidor real.
- Rotas que consultam persistência devem ser testadas com o banco real em Docker, sem mocks do servidor ou do banco.
- Os testes E2E devem rodar em `npm test`; o CI deve fornecer serviços reais necessários, incluindo PostgreSQL quando usado pela rota.
