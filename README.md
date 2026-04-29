# CEP API — Consulta de Endereço com Cache Lazy Load e Persistência Assíncrona

API backend em **NestJS** para consulta de endereços via CEP, com cache Redis, persistência assíncrona via BullMQ e arquitetura hexagonal.

---

## Stack Técnica
| Tecnologia | Finalidade |
|---|---|
| Nestjs | Framework principal |
| Mysql | Banco relacional |
| Redis | Cache |
| BullMQ | Fila de persistência assíncrona |
| TypeORM | ORM para Mysql |
| ViaCEP | API pública de consulta de CEP |
| Swagger | Documentação da API |
| Docker Compose | Orquestração de containers |

---

## Como Rodar o Projeto:
### Pré-requisitos
- [Docker](https://docs.docker.com/get-docker/) e [Docker Compose](https://docs.docker.com/compose/)

#### Clone o repositório

```bash
git clone https://github.com/fmarcos8/cd2-teste
cd cd2-teste
```

#### Inicie os containers com Docker

```bash
docker compose up -d --build
```

---

## Como accessar o Swagger:
Com a aplicação rodando, acesse:

```
http://localhost:3000/api/docs
```

## Endpoints

### `GET /address/:cep`

Consulta os dados do CEP. Aceita CEP com ou sem formatação.

**Exemplos:**
```
GET /address/01310100
GET /address/01310-100
```

**Resposta 200 OK:**

```json
{
  "id": 1, // Caso o endereço esteja cadastrado
  "cep": "01001000",
  "street": "Praça da Sé",
  "neighborhood": "Sé",
  "city": "São Paulo",
  "state": "SP"
}
```

## Fluxo de Lazy Load

```
GET /address/:cep
        │
        ▼
┌───────────────────────┐
│  1. Cache Redis       │  ← Cache 
└──────────┬────────────┘
           │ não encontrado
           ▼
┌───────────────────────┐
│  2. Banco de Dados    │  ← Fonte de verdade
└──────────┬────────────┘
           │ não encontrado
           ▼
┌───────────────────────┐
│  3. ViaCEP (HTTP)     │  ← Consulta externa
└──────────┬────────────┘
           │ responde imediatamente ao cliente
           ▼
┌───────────────────────┐
│  4. Fila BullMQ       │  ← Job assíncrono enfileirado
│  (persistência)       │
└───────────────────────┘
```
> A resposta ao cliente acontece assim que os dados são obtidos, sem esperar a persistência.

---

## Estratégia de Cache
- **Redis é tratado apenas como cache**, nunca como fonte de verdade.
- TTL configurável via variável `REDIS_TTL` (padrão: 3600 segundos / 1 hora).
- Ao encontrar no banco, o cache é reaquecido caso tenha expirado.

## Funcionamento da Fila (BullMQ)

- Após consulta ao ViaCEP, um job é enfileirado com o CEP e os dados do endereço como payload.
-  O worker (JobsProcessor) processa o jobde forma assíncrona
-  Antes de salvar, verifica se ja existe no banco. Assim evitando erro de duplicidade.
- Caso não exista, salva no Mysql e no redis com TTL.

## Como a concorrência foi tratada

Existem três proteções para evitar dados duplicados:

### 1. Evita duplicar jobs na fila

Se várias requisições do mesmo CEP chegarem ao mesmo tempo, só um job é criado.
Isso acontece porque todos usam o mesmo jobId, e a fila ignora repetidos.

### 2. Verificação antes de salvar

Mesmo que dois jobs passem, o sistema confere se o CEP já existe no banco antes de salvar.
Se já existir, ele não salva novamente.

### 3. Regra no banco de dados

O campo cep é único no banco.
Ou seja, mesmo que tudo falhe antes, o banco não permite duplicação.

## Decisões Técnicas e Trade-offs

### Arquitetura Hexagonal - (PORT and ADAPTERS)
O domínio (entidades, regras de negócio) é completamente isolado de frameworks e infraestrutura. Cada dependência externa (banco, cache, fila, HTTP) é injetada via interface (porta), permitindo assim a substituição de implementações sem alterar o domínio.

### Cache verificado antes do Banco
Consultei o cache antes do banco por performance, já que o Redis é uma camada em memória e responde mais rápido. Além disso, como os dados de CEP são praticamente imutáveis, o risco de inconsistência é baixo

### Timeout no ViaCEP
Configurável via `VIACEP_TIMEOUT`. Ao exceder o timeout, a API retorna `503 Service Unavailable` em vez de deixar a requisição pendurada indefinidamente.
