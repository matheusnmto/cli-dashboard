# cli-dashboard — Obsidian Project Sync

Monorepo com duas interfaces (CLI e Web) que sincronizam e visualizam dados de projetos extraídos diretamente de arquivos Markdown do Obsidian (`docs/projetos.md`).

| Interface | Tecnologia | Descrição |
|-----------|------------|-----------|
| **cli/**  | Python + Rich | Dashboard de terminal para acesso rápido |
| **web/**  | Next.js + Tailwind | Painel visual moderno com estética Dark Tech |

## Estrutura do Monorepo

```
cli-dashboard/
├── docs/           # Fonte de Dados (Cofre Obsidian)
│   └── projetos.md
├── cli/            # Interface de Terminal
│   ├── dashboard.py
│   └── requirements.txt
├── web/            # Interface Web (Next.js)
│   ├── app/
│   ├── components/
│   └── lib/
└── README.md
```

## Como Operar

### 1. Interface CLI
Acesse rapidamente o status dos projetos pelo terminal:
```bash
cd cli
pip3 install -r requirements.txt
python3 dashboard.py
```

### 2. Interface Web
Visualize o ecossistema de projetos em um dashboard moderno:
```bash
cd web
npm install
npm run dev
```
Acesse em: [http://localhost:3000](http://localhost:3000)

## Sincronização
O sistema utiliza o arquivo `docs/projetos.md` como única fonte de verdade. Qualquer alteração na tabela Markdown dentro do Obsidian será refletida instantaneamente em ambos os dashboards ao recarregar.
