<div align="center">

# 💰 Planej.ai

### Planejamento financeiro inteligente com inteligência artificial

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google%20gemini&logoColor=white)](https://ai.google.dev/)

<p align="center">
  Transforme seus objetivos financeiros em planos de ação concretos através de diagnósticos personalizados e mentoria interativa via IA.
</p>

</div>

---

## 🎯 Sobre o Projeto

O **Planej.ai** é uma plataforma moderna desenvolvida para simplificar o planejamento financeiro pessoal. Através de um formulário interativo de múltiplas etapas, a aplicação avalia o custo das suas metas, prazos, rendas e custos fixos para calcular a viabilidade do plano e entregar diagnósticos detalhados potencializados pela API do **Google Gemini**.

A aplicação também conta com um **Mentor Financeiro Virtual**, permitindo tirar dúvidas em tempo real com base no contexto específico da sua simulação.

---

## ✨ Principais Funcionalidades

- 📋 **Formulário Multi-Step Intuitivo:** Coleta progressiva de meta financeira, prazo, renda mensal bruta, gastos fixos e parcelas.
- 📊 **Cálculo de Viabilidade Automático:** Identificação imediata da economia mensal necessária e comparação com a margem real do usuário.
- 💡 **Insights Personalizados com IA:** Diagnósticos práticos, estratégias de aporte, ideias de renda extra e recomendações de investimento gerados pelo Gemini em formato estruturado.
- 💬 **Mentoria Financeira Interativa (Chat):** Chat contextualizado com a simulação ativa, feedback de carregamento, tratamento de erros e rolagem automática para novas mensagens.
- 📂 **Histórico Completo de Simulações:** Persistência no `localStorage` de todas as simulações e conversas anteriores, com visualização de métricas e opção de exclusão.
- 🌓 **Tema Claro & Escuro (Dark Mode):** Alternância fluida de temas com tipografia Inter e estilização via Tailwind CSS v4.

---

## 🛠️ Tecnologias & Bibliotecas

- **[React](https://react.dev/)** — Biblioteca para interfaces web dinâmicas
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática e segurança em tempo de desenvolvimento
- **[Vite](https://vite.dev/)** — Build tool ultra-rápido para desenvolvimento frontend
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Framework CSS utilitário para design responsivo
- **[@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai)** — SDK oficial para integração com o Gemini
- **[React Router DOM](https://reactrouter.com/)** — Gerenciamento de rotas e navegação client-side
- **[Lucide React](https://lucide.dev/)** — Pacote de ícones minimalistas e consistentes
- **[@fontsource/inter](https://fontsource.org/fonts/inter)** — Tipografia moderna integrada

---

## 📁 Estrutura de Pastas

```text
planejai/
├── public/                    # Assets estáticos públicos e favicon
├── src/
│   ├── assets/                # Imagens e ilustrações
│   ├── components/
│   │   ├── features/
│   │   │   ├── Insights/      # Cards de diagnóstico e chat com o mentor
│   │   │   ├── Simulation/    # Componentes do formulário multi-etapas
│   │   │   └── SimulationResults/ # Cards de métricas e resultados
│   │   ├── layout/            # Estrutura base (RootLayout, Header)
│   │   └── shared/            # Botões, inputs, divisores e heros reutilizáveis
│   ├── context/               # Context API (Gerenciamento do Tema)
│   ├── data/                  # Prompts de IA e configurações estáticas
│   ├── hooks/                 # Custom hooks (Storage, Insights, Tema)
│   ├── pages/                 # Páginas (Formulário, Resultados, Histórico)
│   ├── services/              # Integração de rede com o Google Gemini
│   ├── styles/                # Configuração de temas e CSS global
│   └── utils/                 # Formatadores de moeda e lógica matemática
├── index.html
├── package.json
└── vite.config.ts



## 🚀 Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone [https://github.com/seu-usuario/planejai.git](https://github.com/seu-usuario/planejai.git)
cd planejaiv


2. Instalar as dependências
Bash
npm install
3. Configurar a chave de API
Crie um arquivo .env na raiz do projeto e adicione sua chave de API obtida no Google AI Studio:

Snippet de código
VITE_GEMINI_API_KEY=sua_chave_aqui
4. Iniciar a aplicação
Bash
npm run dev
Acesse http://localhost:5173 no seu navegador para testar a aplicação.

📄 Licença
Este projeto é distribuído sob a licença MIT. Consulte o arquivo LICENSE para mais informações.