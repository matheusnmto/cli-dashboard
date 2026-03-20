# cli-dashboard — Obsidian Project Sync

Monorepo with two interfaces (CLI & Web) that sync and visualize project data extracted directly from Obsidian Markdown files (`docs/projetos.md`).

| Interface | Technology | Description |
|-----------|------------|-------------|
| **cli/** | Python + Rich | Terminal dashboard for quick access |
| **web/** | Next.js + Tailwind | Modern visual panel with Dark Tech aesthetic |

## Monorepo Structure
```
cli-dashboard/
├── docs/           # Data Source (Obsidian Vault)
│   └── projetos.md
├── cli/            # Terminal Interface
│   ├── dashboard.py
│   └── requirements.txt
├── web/            # Web Interface (Next.js)
│   ├── app/
│   ├── components/
│   └── lib/
└── README.md
```

## How to Run

### 1. CLI Interface

Quickly access project status from the terminal:
```bash
cd cli
pip3 install -r requirements.txt
python3 dashboard.py
```

### 2. Web Interface

Visualize your project ecosystem in a modern dashboard:
```bash
cd web
npm install
npm run dev
```

Access at: [http://localhost:3000](http://localhost:3000)

## Sync

The system uses `docs/projetos.md` as the single source of truth. Any change to the Markdown table inside Obsidian is instantly reflected in both dashboards on reload.
