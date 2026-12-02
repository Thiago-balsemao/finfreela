# FinFreela — Tela de Emissão de Recibos

Interface web responsiva da tela **Emitir Recibo** desenvolvida para o projeto Fintech **FinFreela** (atividade avaliativa FIAP — Fase 04).

## Histórico de Versões

### Versão 2.0 (Atual — Interatividade com JavaScript)
Adição de camada interativa em JavaScript puro (`dist/js/recibo.js`), mantendo toda a estilização responsiva e o funcionamento offline direto pelo arquivo `.html`:
- **Seleção dinâmica de recebimentos:** ao alternar entre os clientes pagos (Bárbara Costa, Eduardo Ramos e Helena), todos os campos do formulário e da pré-visualização (valores numéricos e por extenso, serviço, categoria, data e número sequencial) são atualizados automaticamente.
- **Edição em tempo real:** alterações na descrição do serviço ou na data do pagamento refletem instantaneamente na folha do recibo.
- **Geração de PDF nativo:** botão *Gerar recibo em PDF* configurado com classes utilitárias `print:hidden` do Tailwind CSS para ocultar menus e formulários durante a impressão/exportação.
- **Compartilhamento rápido:** integração direta via `mailto:` (e-mail) e `wa.me` (WhatsApp) com mensagem formatada contendo os dados do recibo.

### Versão 1.0 (Estrutura Estática Base)
- Construção completa do layout da tela de emissão de recibos fiel ao protótipo do FinFreela utilizando apenas **HTML5 semântico** e **Tailwind CSS v4** (sem JavaScript).
- Implementação de navegação responsiva (*Mobile First*), com menu horizontal deslizável em dispositivos móveis e barra lateral fixa em telas desktop.

## Tecnologias Utilizadas
- **HTML5** semântico
- **Tailwind CSS v4** (compilado via `@tailwindcss/cli`)
- **JavaScript (ES6+)**

## Estrutura do Projeto
```text
finfreela-recibo/
├── src/
│   └── input.css        # Diretivas do Tailwind CSS v4 e configuração da fonte Inter
├── dist/
│   ├── index.html       # Estrutura principal da tela Emitir Recibo
│   ├── css/
│   │   └── styles.css   # CSS compilado gerado pelo Tailwind CLI
│   └── js/
│       └── recibo.js    # Lógica de atualização dinâmica, PDF e compartilhamento
├── package.json
└── README.md