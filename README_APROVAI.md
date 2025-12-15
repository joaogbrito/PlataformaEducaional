# 🎯 aprovAI - Plataforma de Preparação para OAB

**Sua jornada inteligente rumo à aprovação na OAB**

Frontend completo desenvolvido em React para ajudar candidatos da OAB (1ª fase) a se prepararem de forma inteligente e eficaz.

---

## 📋 Sobre o Projeto

A **aprovAI** é uma plataforma educacional focada em candidatos da 1ª fase da OAB, oferecendo:

- ✅ **Trilhas de estudo personalizadas**
- 📚 **Banco de questões comentadas**
- ⚖️ **Simulados com correção automática**
- 📊 **Relatórios de desempenho detalhados**
- 🎥 **Videoaulas focadas no edital da OAB**

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. **Clone ou navegue até o diretório do projeto:**
```bash
cd aprovai-frontend
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse no navegador:**
```
http://localhost:5173
```

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

---

## 🎨 Identidade Visual

### Cores Principais
- **Azul Escuro** (#1a3a5c) - Confiança e seriedade
- **Dourado** (#d4af37) - Conquista e aprovação
- **Branco** (#ffffff) - Clareza e foco

### Tipografia
- **Fonte Principal:** Montserrat (Google Fonts)
- Variações: Light (300), Regular (400), Medium (500), SemiBold (600), Bold (700), ExtraBold (800)

---

## 📂 Estrutura do Projeto

```
aprovai-frontend/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button.jsx       # Botão customizado
│   │   ├── Card.jsx         # Card component
│   │   ├── Container.jsx    # Container responsivo
│   │   ├── Header.jsx       # Cabeçalho da aplicação
│   │   ├── Footer.jsx       # Rodapé
│   │   ├── Input.jsx        # Input de formulário
│   │   └── ProgressBar.jsx  # Barra de progresso
│   │
│   ├── pages/               # Páginas da aplicação
│   │   ├── LandingPage.jsx      # Página inicial/landing
│   │   ├── AuthPage.jsx         # Login/Cadastro
│   │   ├── DashboardPage.jsx    # Dashboard do aluno
│   │   ├── StudyPage.jsx        # Tela de estudo com questões
│   │   ├── SimulationPage.jsx   # Simulados
│   │   ├── ReportsPage.jsx      # Relatórios de desempenho
│   │   ├── VideoLessonsPage.jsx # Catálogo de videoaulas
│   │   └── ProfilePage.jsx      # Perfil do usuário
│   │
│   ├── data/                # Dados mockados
│   │   └── mockData.js      # Questões, aulas, progresso, etc.
│   │
│   ├── styles/              # Estilos globais
│   │   ├── GlobalStyles.js  # Estilos CSS globais
│   │   └── theme.js         # Tema (cores, fontes, etc.)
│   │
│   ├── App.jsx              # Componente principal com rotas
│   └── main.jsx             # Entry point da aplicação
│
├── public/                  # Arquivos públicos
├── package.json             # Dependências do projeto
└── vite.config.js          # Configuração do Vite
```

---

## 🌐 Rotas da Aplicação

| Rota | Página | Descrição |
|------|--------|-----------|
| `/` | Landing Page | Página inicial com apresentação da plataforma |
| `/auth` | Login/Cadastro | Autenticação do usuário |
| `/dashboard` | Dashboard | Painel principal com progresso e estatísticas |
| `/estudo` | Estudo | Questões comentadas para praticar |
| `/simulados` | Simulados | Simulados completos com timer |
| `/relatorios` | Relatórios | Análise de desempenho e evolução |
| `/videoaulas` | Videoaulas | Catálogo de aulas por disciplina |
| `/perfil` | Perfil | Dados pessoais e configurações |

---

## 🎯 Funcionalidades Implementadas

### 1. Landing Page
- ✅ Hero section com CTA principal
- ✅ Seção de benefícios (6 cards)
- ✅ "Como funciona" (4 etapas)
- ✅ Depoimentos de alunos aprovados
- ✅ Seção de garantia/autoridade
- ✅ CTA final para cadastro

### 2. Autenticação
- ✅ Tabs para Login e Cadastro
- ✅ Validação de formulários
- ✅ Mensagens de erro
- ✅ Botão de login social (visual)

### 3. Dashboard
- ✅ Cards de estatísticas (questões, acerto, simulados, horas)
- ✅ Barra de progresso da trilha
- ✅ Indicador de dias consecutivos
- ✅ Sugestões diárias da IA
- ✅ Cards de ação (estudar, simulado, relatórios)

### 4. Estudo (Questões)
- ✅ Interface de questão com 4 alternativas
- ✅ Seleção de resposta
- ✅ Feedback imediato (correta/incorreta)
- ✅ Explicação comentada
- ✅ Estatística de acerto dos alunos
- ✅ Navegação entre questões
- ✅ Sidebar com lista de questões

### 5. Simulados
- ✅ Timer regressivo funcional
- ✅ Grid de navegação entre questões
- ✅ Indicador visual de questões respondidas
- ✅ Modal de confirmação ao finalizar
- ✅ Aviso de questões não respondidas
- ✅ Navegação anterior/próxima

### 6. Relatórios
- ✅ Cards de estatísticas gerais
- ✅ Gráfico de evolução (8 simulados)
- ✅ Desempenho por disciplina
- ✅ Barras de progresso por matéria
- ✅ Insights automáticos (ponto forte, atenção, dicas)
- ✅ Mensagens motivacionais

### 7. Videoaulas
- ✅ Catálogo de aulas
- ✅ Filtro por disciplina
- ✅ Cards com thumbnail, duração e nível
- ✅ Descrição das aulas
- ✅ Botão para assistir

### 8. Perfil
- ✅ Avatar e informações do usuário
- ✅ Cards de estatísticas pessoais
- ✅ Edição de dados pessoais
- ✅ Configuração de metas de estudo
- ✅ Formulários validados

---

## 💾 Dados Mockados

Todos os dados são **estáticos/mockados** para demonstração. Incluem:

- **8 Disciplinas** (Constitucional, Administrativo, Civil, Penal, etc.)
- **5 Questões comentadas** com explicações
- **6 Videoaulas** de diferentes disciplinas
- **4 Depoimentos** de alunos aprovados
- **Progresso do usuário** (487 questões, 72% acerto, 8 simulados)
- **8 Simulados** no histórico de desempenho
- **Estatísticas por disciplina** (8 matérias)

---

## 🎨 Design Responsivo

Todo o layout foi desenvolvido com **mobile-first** e é totalmente responsivo:

- **Desktop** (>1280px): Layout completo com sidebars
- **Laptop** (1024px - 1279px): Layout adaptado
- **Tablet** (768px - 1023px): Menu hambúrguer, grid simplificado
- **Mobile** (<768px): Stack vertical, componentes otimizados

---

## 🔧 Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript
- **Vite** - Build tool e dev server
- **React Router DOM** - Roteamento
- **Styled Components** - CSS-in-JS
- **Google Fonts** - Tipografia (Montserrat)

---

## 📱 Técnicas de UX/Copywriting Aplicadas

### Persuasão e Conversão
- ✅ Princípio AIDA (Atenção, Interesse, Desejo, Ação)
- ✅ CTAs claros e persuasivos
- ✅ Prova social (depoimentos)
- ✅ Senso de progresso constante

### Linguagem Motivacional
- ✅ "Você está mais perto da aprovação do que imagina"
- ✅ "Continue assim! Você está no caminho certo"
- ✅ "Pequenos avanços diários geram grandes resultados"
- ✅ Tom de voz parceiro e encorajador

### Gamificação
- ✅ Barras de progresso
- ✅ Contador de dias consecutivos (streak)
- ✅ Badges de conquistas
- ✅ Gráficos de evolução

---

## 🚀 Próximos Passos (Futuras Implementações)

Esta é uma versão **mockup/frontend only**. Para evoluir para produção:

1. **Backend**
   - API REST com Node.js/Express ou similar
   - Banco de dados (PostgreSQL/MongoDB)
   - Autenticação JWT
   - Sistema de progresso real

2. **Funcionalidades Avançadas**
   - IA real para recomendações personalizadas
   - Integração com APIs de vídeo (YouTube/Vimeo)
   - Sistema de pagamentos
   - Área de comunidade/fórum
   - Notificações push
   - Modo offline (PWA)

3. **Analytics**
   - Google Analytics
   - Heatmaps (Hotjar)
   - A/B Testing
   - Métricas de conversão

---

## 📝 Notas de Desenvolvimento

### Estrutura de Componentes
- Componentes altamente **reutilizáveis** e **composables**
- Props bem definidas com valores padrão
- Uso de transient props (`$prop`) do Styled Components
- Responsividade com media queries do tema

### Boas Práticas Aplicadas
- ✅ Código limpo e organizado
- ✅ Componentização forte
- ✅ Separação de concerns
- ✅ DRY (Don't Repeat Yourself)
- ✅ Mobile-first approach
- ✅ Acessibilidade básica

---

## 👨‍💻 Autor

Desenvolvido como projeto de demonstração para a **aprovAI** - Plataforma educacional focada na aprovação de candidatos da OAB.

---

## 📄 Licença

Este é um projeto de demonstração. Todos os direitos reservados.

---

## 🎉 Conclusão

Este projeto demonstra um **frontend completo e profissional** de uma plataforma educacional, com:

- ✅ Design moderno e atrativo
- ✅ UX otimizada para conversão
- ✅ Código limpo e escalável
- ✅ Totalmente responsivo
- ✅ Navegação fluida
- ✅ Identidade visual consistente
- ✅ Experiência do usuário motivacional

**Pronto para ser apresentado como MVP ou evoluir para uma aplicação completa com backend!** 🚀
