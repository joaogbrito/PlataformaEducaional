# 🏗️ Arquitetura da aprovAI

## 📋 Visão Geral da Arquitetura

Este documento descreve a arquitetura técnica e as decisões de design do frontend da **aprovAI**.

---

## 🎯 Decisões Técnicas

### Por que React + Vite?

**React** foi escolhido por:
- ✅ Componentização natural
- ✅ Ecossistema maduro e robusto
- ✅ Performance otimizada com Virtual DOM
- ✅ Facilidade para escalar o projeto

**Vite** foi escolhido por:
- ✅ Velocidade de desenvolvimento (Hot Module Replacement)
- ✅ Build otimizado para produção
- ✅ Configuração zero
- ✅ Suporte nativo a ES modules

### Por que Styled Components?

- ✅ CSS-in-JS permite estilos dinâmicos baseados em props
- ✅ Isolamento de estilos (sem conflitos de classes)
- ✅ Tema centralizado e reutilizável
- ✅ Melhor Developer Experience
- ✅ Código mais limpo e organizado

### Por que React Router?

- ✅ Roteamento declarativo
- ✅ Navegação programática
- ✅ Suporte a rotas aninhadas
- ✅ Gestão de histórico

---

## 📂 Estrutura de Pastas Detalhada

```
src/
├── components/          # Componentes reutilizáveis (Atomic Design)
│   ├── Button.jsx      # Botão com variantes (primary, secondary, outline, ghost)
│   ├── Card.jsx        # Card composable (Header, Title, Subtitle, Body, Footer)
│   ├── Container.jsx   # Container responsivo com max-width
│   ├── Header.jsx      # Header com variants (landing, dashboard)
│   ├── Footer.jsx      # Rodapé da landing page
│   ├── Input.jsx       # Input com label, erro, hint
│   └── ProgressBar.jsx # Barra de progresso animada
│
├── pages/              # Páginas completas (1 rota = 1 página)
│   ├── LandingPage.jsx     # Hero + Benefícios + Como Funciona + Depoimentos
│   ├── AuthPage.jsx        # Login/Cadastro com tabs e validação
│   ├── DashboardPage.jsx   # Dashboard com estatísticas e sugestões
│   ├── StudyPage.jsx       # Questões comentadas com explicações
│   ├── SimulationPage.jsx  # Simulado com timer e navegação
│   ├── ReportsPage.jsx     # Gráficos e análise de desempenho
│   ├── VideoLessonsPage.jsx # Catálogo de videoaulas
│   └── ProfilePage.jsx     # Perfil e configurações do usuário
│
├── data/               # Dados mockados (substituir por API futuramente)
│   └── mockData.js     # Questões, aulas, progresso, depoimentos, etc.
│
├── styles/             # Estilos globais e tema
│   ├── GlobalStyles.js # Reset CSS + estilos globais
│   └── theme.js        # Cores, fontes, tamanhos, breakpoints
│
├── App.jsx             # Rotas e tema provider
└── main.jsx            # Entry point
```

---

## 🎨 Sistema de Design

### Theme (Design Tokens)

```javascript
// src/styles/theme.js
theme = {
  colors: {
    darkBlue: '#1a3a5c',
    gold: '#d4af37',
    white: '#ffffff',
    // ... outros
  },
  fonts: {
    primary: "'Montserrat', sans-serif"
  },
  fontSizes: {
    xs: '0.75rem',
    // ... outros
  },
  spacing: {
    xs: '0.5rem',
    // ... outros
  },
  borderRadius: {
    sm: '0.25rem',
    // ... outros
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '1280px'
  }
}
```

### Componentes Base

Todos os componentes seguem um padrão:

```jsx
// Exemplo: Button.jsx
const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  ...props
}) => {
  return (
    <StyledButton
      $variant={variant}  // $ = transient prop (não vai pro DOM)
      $size={size}
      {...props}
    >
      {children}
    </StyledButton>
  );
};
```

---

## 🔄 Fluxo de Navegação

```
Landing Page (/)
    ↓
Login/Cadastro (/auth)
    ↓
Dashboard (/dashboard)
    ↓
    ├── Estudo (/estudo)
    ├── Simulados (/simulados)
    ├── Relatórios (/relatorios)
    ├── Videoaulas (/videoaulas)
    └── Perfil (/perfil)
```

### Navegação Programática

```jsx
// Usando useNavigate do React Router
const navigate = useNavigate();

// Exemplo no Button
<Button onClick={() => navigate('/dashboard')}>
  Acessar Dashboard
</Button>
```

---

## 📊 Gerenciamento de Estado

### Estado Local (useState)

Usado para:
- Formulários (AuthPage, ProfilePage)
- Seleção de alternativas (StudyPage, SimulationPage)
- Filtros (VideoLessonsPage)
- Modais (SimulationPage)

```jsx
const [selectedAnswer, setSelectedAnswer] = useState(null);
const [isAnswered, setIsAnswered] = useState(false);
```

### Props Drilling

Dados mockados são importados diretamente nas páginas:

```jsx
import { questions, userProgress } from '../data/mockData';
```

**Para produção:** Substituir por:
- Context API (para estado global simples)
- Redux/Zustand (para estado complexo)
- React Query (para cache de dados da API)

---

## 🎭 Padrões de Componentes

### Card Composable

```jsx
// Uso do Card
<Card>
  <Card.Header>
    <Card.Title>Título</Card.Title>
    <Card.Subtitle>Subtítulo</Card.Subtitle>
  </Card.Header>
  <Card.Body>
    Conteúdo
  </Card.Body>
  <Card.Footer>
    Rodapé
  </Card.Footer>
</Card>
```

### Header com Variants

```jsx
// Landing page
<Header variant="landing" />

// Páginas autenticadas
<Header variant="dashboard" />
```

### Responsividade

Todos os componentes usam media queries do tema:

```jsx
@media (max-width: ${props => props.theme.breakpoints.tablet}) {
  grid-template-columns: 1fr;
}
```

---

## 🚀 Performance

### Otimizações Implementadas

1. **Code Splitting** (automático pelo Vite)
   - Cada página é um chunk separado
   - Lazy loading de rotas

2. **Styled Components**
   - CSS otimizado em build time
   - Estilos críticos inline

3. **Imagens**
   - Placeholders via placeholder.com
   - Avatares via pravatar.cc
   - Lazy loading nativo (`loading="lazy"`)

4. **Transições CSS**
   - Hardware accelerated (transform, opacity)
   - Transições suaves (0.3s ease)

---

## 🎨 Design System Guidelines

### Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Dark Blue | #1a3a5c | Textos principais, backgrounds de destaque |
| Gold | #d4af37 | CTAs, highlights, conquistas |
| White | #ffffff | Backgrounds claros |
| Gray | #6b7280 | Textos secundários |
| Success | #10b981 | Feedbacks positivos |
| Error | #ef4444 | Feedbacks de erro |

### Tipografia

```
Font Family: Montserrat
Weights: 300, 400, 500, 600, 700, 800

Scale:
xs: 12px
sm: 14px
base: 16px
lg: 18px
xl: 20px
2xl: 24px
3xl: 30px
4xl: 36px
5xl: 48px
6xl: 60px
```

### Espaçamentos

```
xs: 8px
sm: 16px
md: 24px
lg: 32px
xl: 48px
2xl: 64px
3xl: 96px
```

### Border Radius

```
sm: 4px   → inputs, small cards
md: 8px   → buttons, cards
lg: 12px  → large cards
xl: 16px  → modals
full: 9999px → pills, avatars
```

### Sombras

```
sm:  0 1px 2px 0 rgba(0, 0, 0, 0.05)   → subtle
md:  0 4px 6px -1px rgba(0, 0, 0, 0.1) → cards
lg:  0 10px 15px -3px rgba(0, 0, 0, 0.1) → hover cards
xl:  0 20px 25px -5px rgba(0, 0, 0, 0.1) → modals
```

---

## 📱 Responsividade

### Breakpoints

```javascript
mobile: 480px   // Smartphones
tablet: 768px   // Tablets portrait
laptop: 1024px  // Tablets landscape, small laptops
desktop: 1280px // Desktops
```

### Grid System

```jsx
// Auto-responsive grid
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 1.5rem;

// Mobile: 1 coluna
// Tablet: 2 colunas
// Desktop: 3-4 colunas (depende do minmax)
```

### Mobile First

Estilos base são para mobile, depois aplicamos media queries:

```jsx
// Base (mobile)
font-size: 1rem;
padding: 1rem;

// Tablet e acima
@media (min-width: 768px) {
  font-size: 1.25rem;
  padding: 2rem;
}
```

---

## 🔐 Autenticação (Mock)

### Fluxo Atual (Frontend Only)

```
1. Usuário preenche formulário
2. Validação básica (frontend)
3. navigate('/dashboard')
```

### Fluxo Futuro (Com Backend)

```
1. Usuário preenche formulário
2. Validação frontend
3. POST /api/auth/login
4. Recebe JWT token
5. Salva no localStorage/cookies
6. Redireciona para /dashboard
7. Rotas protegidas verificam token
```

---

## 📊 Dados Mockados

### Estrutura

```javascript
// mockData.js
export const disciplines = [...];      // 8 disciplinas
export const questions = [...];        // 5 questões comentadas
export const videoLessons = [...];     // 6 videoaulas
export const testimonials = [...];     // 4 depoimentos
export const userProgress = {...};     // Progresso do usuário
export const dailySuggestions = [...]; // 4 sugestões
export const simulations = [...];      // 3 simulados
export const performanceHistory = [...]; // 8 resultados
```

### Substituição Futura

Criar serviços para consumir API:

```javascript
// services/api.js
export const getQuestions = async () => {
  const response = await fetch('/api/questions');
  return response.json();
};

// Uso nas páginas
const { data: questions } = useQuery('questions', getQuestions);
```

---

## 🎯 Funcionalidades por Página

### Landing Page
- **Objetivo:** Conversão (cadastro)
- **Técnicas:** AIDA, prova social, CTAs múltiplos
- **Componentes:** Hero, Benefits Grid, Steps, Testimonials, CTA Section

### Auth Page
- **Objetivo:** Onboarding
- **Técnicas:** Tabs, validação inline, social login
- **Estado:** formData, errors, activeTab

### Dashboard
- **Objetivo:** Engajamento
- **Técnicas:** Gamificação, sugestões diárias, quick actions
- **Dados:** userProgress, dailySuggestions

### Study Page
- **Objetivo:** Aprendizado
- **Técnicas:** Feedback imediato, explicações, estatísticas
- **Estado:** currentQuestion, selectedAnswer, isAnswered

### Simulation Page
- **Objetivo:** Prática realística
- **Técnicas:** Timer, navegação visual, modal de confirmação
- **Estado:** answers, timeRemaining, currentQuestion

### Reports Page
- **Objetivo:** Motivação e insights
- **Técnicas:** Visualizações, comparações, mensagens motivacionais
- **Componentes:** Gráficos, barras de progresso, insights cards

---

## 🧪 Testes (Futuro)

### Estratégia Sugerida

```
1. Unit Tests
   - Componentes individuais (Button, Card, Input)
   - Funções utilitárias

2. Integration Tests
   - Fluxos de formulários
   - Navegação entre páginas

3. E2E Tests
   - Jornada completa do usuário
   - Cenários críticos (cadastro → estudo → simulado)
```

### Ferramentas Sugeridas

- **Vitest** - Unit/Integration (fast, Vite native)
- **React Testing Library** - Component testing
- **Cypress** ou **Playwright** - E2E

---

## 🚀 Deploy (Futuro)

### Plataformas Recomendadas

1. **Vercel** (recomendado)
   - Deploy automático do GitHub
   - Edge functions
   - Analytics integrado

2. **Netlify**
   - Similar ao Vercel
   - Forms integrados

3. **GitHub Pages**
   - Grátis
   - Simples para projetos estáticos

### Configuração de Build

```bash
npm run build  # Gera pasta dist/

# Deploy
npx vercel --prod
```

---

## 📈 Métricas e Analytics (Futuro)

### Eventos para Trackear

```javascript
// Landing Page
- Click em CTA principal
- Scroll até depoimentos
- Click em "Como funciona"

// Dashboard
- Tempo na página
- Click nas sugestões
- Taxa de engajamento

// Study
- Taxa de acerto
- Tempo por questão
- Questões completadas

// Simulation
- Taxa de conclusão
- Tempo médio
- Questões em branco
```

### Ferramentas

- Google Analytics 4
- Hotjar (heatmaps)
- PostHog (open source)

---

## 🔄 CI/CD (Futuro)

### GitHub Actions

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm run build
      - run: npm run test
      - uses: vercel/action@v1
```

---

## 🎓 Aprendizados e Decisões

### O que funciona bem

✅ Componentização forte
✅ Styled Components para estilos dinâmicos
✅ Theme centralizado
✅ Mobile-first
✅ Dados mockados organizados

### O que melhorar em produção

🔄 Adicionar testes automatizados
🔄 Implementar Error Boundaries
🔄 Adicionar Loading states
🔄 Implementar cache de dados
🔄 Otimizar imagens (Next.js Image)
🔄 Adicionar SEO (meta tags, Open Graph)

---

## 📚 Recursos para Evolução

### Backend Suggestions
- Node.js + Express
- NestJS (estruturado)
- Django/FastAPI (Python)

### Database
- PostgreSQL (relacional)
- MongoDB (documentos)
- Supabase (BaaS)

### Autenticação
- JWT + Refresh Tokens
- Auth0 / Clerk (SaaS)
- Firebase Auth

### Features Avançadas
- WebSockets (simulados em tempo real)
- IA real (OpenAI, Anthropic)
- Stripe (pagamentos)
- Email (SendGrid, Resend)

---

## 🎉 Conclusão

A arquitetura da aprovAI foi projetada para ser:

✅ **Escalável** - Fácil adicionar novos componentes e páginas
✅ **Manutenível** - Código limpo e organizado
✅ **Performática** - Otimizações desde o início
✅ **Responsiva** - Funciona em todos os dispositivos
✅ **Profissional** - Pronta para apresentação

**Próximo passo:** Adicionar backend e transformar em aplicação completa! 🚀
