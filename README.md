# aprovAI - Plataforma de Preparação para OAB

![aprovAI Logo](https://via.placeholder.com/800x200/4B63DD/FFFFFF?text=aprovAI+-+Sua+jornada+inteligente+rumo+%C3%A0+aprova%C3%A7%C3%A3o+na+OAB)

## Sobre o Projeto

A **aprovAI** é uma plataforma educacional completa focada na preparação de candidatos para a **1ª fase do exame da OAB** (Ordem dos Advogados do Brasil). Combinando inteligência artificial com metodologias pedagógicas eficazes, oferecemos uma experiência personalizada de estudos.

### Principais Funcionalidades

- **Trilhas de Estudo Personalizadas**: Planos de estudo adaptados ao seu ritmo e disponibilidade
- **Banco de Questões Comentadas**: Milhares de questões com explicações detalhadas
- **Simulados Inteligentes**: Simulados que se adaptam ao seu nível de conhecimento
- **Relatórios de Desempenho**: Acompanhe sua evolução em tempo real
- **Videoaulas Focadas**: Conteúdo em vídeo alinhado ao edital da OAB
- **Dashboard Motivacional**: Interface que incentiva seu progresso diário

## Tecnologias Utilizadas

### Frontend
- **React 19** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **Styled Components** - CSS-in-JS para estilização
- **React Router DOM** - Gerenciamento de rotas
- **ESLint** - Linter para manter qualidade do código

### Backend/Infraestrutura
- **Supabase** - Backend as a Service (BaaS)
  - Autenticação de usuários
  - Banco de dados PostgreSQL
  - APIs REST e Realtime
  - Row Level Security (RLS)

## Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/joaogbrito/SistemaEducacional.git
cd SistemaEducacional
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas credenciais do Supabase:

```env
VITE_SUPABASE_URL=sua-url-do-supabase
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. Execute o projeto

```bash
npm run dev
```

O projeto estará rodando em `http://localhost:5173`

## Scripts Disponíveis

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Cria build de produção
npm run preview  # Visualiza o build de produção localmente
npm run lint     # Executa o linter para verificar código
```

## Estrutura do Projeto

```
aprovai-frontend/
├── public/              # Arquivos públicos estáticos
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── common/     # Componentes comuns (Button, Card, etc)
│   │   └── layout/     # Componentes de layout (Header, Footer, etc)
│   ├── pages/          # Páginas da aplicação
│   │   ├── Landing.jsx
│   │   ├── Auth.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Estudo.jsx
│   │   ├── Simulados.jsx
│   │   ├── Relatorios.jsx
│   │   └── Videoaulas.jsx
│   ├── lib/            # Configurações e utilitários
│   │   └── supabaseClient.js
│   ├── mock/           # Dados mockados para desenvolvimento
│   ├── styles/         # Estilos globais
│   ├── App.jsx         # Componente raiz
│   └── main.jsx        # Ponto de entrada
├── .env                # Variáveis de ambiente (NÃO COMMITAR)
├── .env.example        # Exemplo de variáveis de ambiente
├── .gitignore          # Arquivos ignorados pelo Git
├── package.json        # Dependências e scripts
└── vite.config.js      # Configuração do Vite
```

## Configuração do Supabase

Para configurar o banco de dados Supabase:

1. Crie uma conta em [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Copie as credenciais (URL e Anon Key) para o arquivo `.env`
4. Execute os scripts SQL fornecidos na documentação para criar as tabelas

Consulte a documentação completa de configuração do banco de dados no projeto.

## Rotas da Aplicação

| Rota | Descrição |
|------|-----------|
| `/` | Landing page |
| `/auth` | Login e cadastro |
| `/dashboard` | Painel do aluno |
| `/estudo` | Área de estudo (videoaulas e questões) |
| `/simulados` | Realização de simulados |
| `/relatorios` | Relatórios de desempenho |
| `/videoaulas` | Catálogo de videoaulas |
| `/perfil` | Perfil e configurações do usuário |

## Segurança

### Boas Práticas Implementadas

- ✅ Arquivo `.env` no `.gitignore` (credenciais nunca são commitadas)
- ✅ Validação de entrada de dados
- ✅ Row Level Security (RLS) no Supabase
- ✅ Autenticação segura via Supabase Auth
- ✅ Sanitização de dados do usuário

### Atenção

- **NUNCA** commite arquivos com credenciais (`.env`)
- **SEMPRE** use `.env.example` como referência para outros desenvolvedores
- **NUNCA** exponha suas chaves de API publicamente

## Deploy

### Recomendações de Deploy

- **Frontend**: Vercel, Netlify, ou Cloudflare Pages
- **Backend**: Supabase (já configurado)

### Passos para Deploy na Vercel

1. Instale a CLI da Vercel: `npm i -g vercel`
2. Execute: `vercel`
3. Configure as variáveis de ambiente no dashboard da Vercel
4. Pronto! Sua aplicação está online

## Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## Licença

Este projeto é privado e de propriedade exclusiva da equipe aprovAI.

## Contato

Para dúvidas ou sugestões, entre em contato:

- Email: contato@aprovai.com.br
- GitHub: [@joaogbrito](https://github.com/joaogbrito)

---

**aprovAI** - Sua jornada inteligente rumo à aprovação na OAB 🎓⚖️
