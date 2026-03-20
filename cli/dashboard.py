import os
import re
from pathlib import Path

from rich.console import Console
from rich.panel import Panel
from rich.table import Table


def parse_markdown_table(filepath: str) -> tuple[list[str], list[list[str]]]:
    """Lê um arquivo Markdown e extrai cabeçalhos e linhas de uma tabela."""
    text = Path(filepath).read_text(encoding="utf-8")

    lines = [
        line.strip()
        for line in text.splitlines()
        if line.strip().startswith("|")
    ]

    if len(lines) < 2:
        raise ValueError(f"Tabela Markdown não encontrada em {filepath}")

    # Primeira linha = cabeçalhos; segunda linha = separador (ignorada)
    headers = [cell.strip() for cell in lines[0].strip("|").split("|")]
    rows: list[list[str]] = []

    for line in lines[2:]:  # pula cabeçalho + separador
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        rows.append(cells)

    return headers, rows


def row_style(status: str) -> str:
    """Retorna o estilo da linha com base no status do projeto."""
    status_lower = status.strip().lower()
    if status_lower in ("ativo", "em andamento"):
        return "green"
    if status_lower == "planejamento":
        return "yellow"
    if status_lower == "revisão":
        return "cyan"
    return ""


def build_table(headers: list[str], rows: list[list[str]]) -> Table:
    """Constrói uma Rich Table a partir dos dados parseados."""
    table = Table(
        show_header=True,
        header_style="bold magenta",
        border_style="bright_blue",
        title_style="bold cyan",
        expand=True,
    )

    for header in headers:
        table.add_column(header, style="bold cyan", justify="center")

    for row in rows:
        status = row[1] if len(row) > 1 else ""
        style = row_style(status)
        table.add_row(*row, style=style)

    return table


def render_dashboard() -> None:
    """Limpa a tela e renderiza o dashboard no terminal."""
    os.system("cls" if os.name == "nt" else "clear")

    console = Console()

    # Caminho relativo ao próprio script → docs/projetos.md
    base_dir = Path(__file__).resolve().parent.parent
    projetos_path = base_dir / "docs" / "projetos.md"

    headers, rows = parse_markdown_table(str(projetos_path))
    table = build_table(headers, rows)

    panel = Panel(
        table,
        title="[bold bright_white]🚀 Workspace do Matheus[/bold bright_white]",
        subtitle="[dim]cli-dashboard • portfolio[/dim]",
        border_style="bright_blue",
        padding=(1, 2),
    )

    console.print()
    console.print(panel)
    console.print()


if __name__ == "__main__":
    render_dashboard()
