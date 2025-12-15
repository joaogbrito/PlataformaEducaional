# Configuração do Banco de Dados - aprovAI

Este diretório contém os scripts SQL necessários para configurar o banco de dados Supabase para o sistema aprovAI.

## Como Configurar

### 1. Acesse o Supabase Dashboard

1. Acesse [https://supabase.com](https://supabase.com) e faça login
2. Selecione seu projeto aprovAI
3. No menu lateral, clique em **SQL Editor**

### 2. Execute o Script de Setup

1. Clique em **New query**
2. Copie todo o conteúdo do arquivo `setup.sql`
3. Cole no editor SQL
4. Clique em **Run** ou pressione `Ctrl+Enter` (Windows/Linux) / `Cmd+Enter` (Mac)

### 3. Verifique a Criação das Tabelas

1. No menu lateral, clique em **Table Editor**
2. Você deverá ver as seguintes tabelas criadas:
   - `profiles` - Perfis dos usuários
   - `discipline_progress` - Progresso por disciplina
   - `question_history` - Histórico de questões
   - `simulation_attempts` - Tentativas de simulados
   - `video_watch_history` - Histórico de videoaulas
   - `study_sessions` - Sessões de estudo

### 4. Configure a Autenticação com Google (Opcional)

Se você quiser habilitar o login com Google:

1. No menu lateral do Supabase, clique em **Authentication** > **Providers**
2. Encontre **Google** na lista e clique para expandir
3. Marque **Enable Sign in with Google**
4. Você precisará criar um projeto no [Google Cloud Console](https://console.cloud.google.com/):
   - Crie um novo projeto ou selecione um existente
   - Acesse **APIs & Services** > **Credentials**
   - Clique em **Create Credentials** > **OAuth 2.0 Client ID**
   - Configure o consent screen se necessário
   - Selecione **Web application** como tipo
   - Adicione os URLs autorizados:
     - **Authorized JavaScript origins**: `http://localhost:5173` (desenvolvimento)
     - **Authorized redirect URIs**: Cole a URL fornecida pelo Supabase
   - Copie o **Client ID** e **Client Secret**
5. Volte ao Supabase e cole as credenciais do Google
6. Clique em **Save**

## Estrutura das Tabelas

### `profiles`
Armazena informações básicas do perfil do usuário:
- Nome, email, avatar
- Meta de data do exame
- Horas de estudo por dia/semana
- Sequência de dias estudando

### `discipline_progress`
Rastreia o progresso do usuário em cada disciplina:
- Número de questões respondidas
- Taxa de acerto (accuracy)
- Porcentagem de progresso

### `question_history`
Histórico completo de todas as questões respondidas:
- ID da questão
- Resposta do usuário
- Se acertou ou errou
- Data/hora da resposta

### `simulation_attempts`
Registro de todas as tentativas de simulados:
- ID do simulado
- Pontuação obtida
- Total de questões
- Tempo gasto

### `video_watch_history`
Acompanha quais videoaulas foram assistidas:
- ID do vídeo
- Se foi assistido ou não
- Porcentagem assistida
- Última vez assistida

### `study_sessions`
Registra sessões de estudo para análise:
- Duração em minutos
- Tipo de atividade (vídeo, questões, etc.)
- Data da sessão

## Segurança

O script já configura **Row Level Security (RLS)** em todas as tabelas, garantindo que:
- Cada usuário só pode ver e modificar seus próprios dados
- Não é possível acessar dados de outros usuários
- As políticas de segurança são aplicadas no nível do banco de dados

## Triggers Automáticos

O script cria triggers para:
1. **Criar perfil automaticamente**: Quando um usuário se cadastra, seu perfil é criado automaticamente
2. **Atualizar timestamps**: Os campos `updated_at` são atualizados automaticamente

## Próximos Passos

Após configurar o banco de dados:
1. Verifique se o arquivo `.env` está configurado com as credenciais corretas
2. Execute `npm run dev` para iniciar a aplicação
3. Tente criar uma nova conta para testar a integração
4. Verifique no Supabase Dashboard se os dados estão sendo salvos corretamente

## Troubleshooting

### Erro: "relation already exists"
Se você receber este erro, significa que as tabelas já existem. Você pode:
- Ignorar o erro (as tabelas já estão criadas)
- Ou deletar as tabelas existentes antes de executar o script novamente

### Perfil não está sendo criado automaticamente
1. Verifique se o trigger `on_auth_user_created` foi criado com sucesso
2. Verifique os logs no Supabase Dashboard em **Database** > **Logs**

### Problemas de permissão
1. Verifique se o RLS está habilitado nas tabelas
2. Verifique se as políticas de segurança foram criadas corretamente
3. Verifique em **Authentication** > **Policies** no Supabase Dashboard
