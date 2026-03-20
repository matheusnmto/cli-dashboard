# Regras do Dashboard Web

1. **Tecnologia:** Use Next.js (App Router) com React e Tailwind CSS.
2. **Fonte de Dados:** O sistema deve ler o arquivo `docs/projetos.md`, fazer o parse da tabela Markdown e transformar isso em um array de objetos JSON para renderizar na tela.
3. **Interface UI:**
   - Crie uma página com um fundo escuro moderno (modo dark).
   - O título deve ser "Workspace do Matheus" com um gradiente chamativo.
   - Em vez de uma tabela, renderize os projetos como **Cards em um Grid**.
   - Cada Card deve ter um badge colorido para o "Status" e uma barra de progresso visual (preenchida de acordo com a porcentagem).