import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import { dailySuggestions } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const DashboardContent = styled.div`
  padding: 2rem 0 4rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 1.5rem 0 3rem;
  }
`;

const WelcomeSection = styled.div`
  margin-bottom: 2rem;
`;

const WelcomeTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['2xl']};
  }
`;

const WelcomeSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.gray};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const StatsCard = styled(Card)`
  background: linear-gradient(135deg, ${props => props.$gradient?.[0] || props.theme.colors.white}, ${props => props.$gradient?.[1] || props.theme.colors.white});
  color: ${props => props.$gradient ? props.theme.colors.white : 'inherit'};
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  margin-bottom: 0.5rem;
  color: ${props => props.$light ? 'inherit' : props.theme.colors.darkBlue};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const StatLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.$light ? 'rgba(255, 255, 255, 0.9)' : props.theme.colors.gray};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const ProgressSection = styled(Card)`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1.5rem;
`;

const ActionCardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ActionCard = styled(Card)`
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.theme.colors.gold};
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

const ActionIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const ActionTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
`;

const ActionDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 1.5rem;
  line-height: 1.5;
`;

const SuggestionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SuggestionItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: ${props => props.theme.colors.offWhite};
  border-radius: ${props => props.theme.borderRadius.md};
  border-left: 4px solid ${props => props.theme.colors.gold};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme.colors.lightBlue};
    transform: translateX(4px);
  }
`;

const SuggestionIcon = styled.div`
  font-size: 2rem;
  flex-shrink: 0;
`;

const SuggestionContent = styled.div`
  flex: 1;
`;

const SuggestionTitle = styled.div`
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.25rem;
`;

const SuggestionDescription = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
`;

const SuggestionTime = styled.div`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
  font-weight: ${props => props.theme.fontWeights.medium};
  flex-shrink: 0;
`;

const StreakBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: ${props => props.theme.colors.lightGold};
  border-radius: ${props => props.theme.borderRadius.full};
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.bold};
  font-size: ${props => props.theme.fontSizes.sm};
  margin-bottom: 1rem;
`;

const DashboardPage = () => {
  const navigate = useNavigate();
  const { profile, loading } = useAuth();

  // Mostrar loading enquanto carrega os dados
  if (loading || !profile) {
    return (
      <PageWrapper>
        <Header variant="dashboard" />
        <DashboardContent>
          <Container>
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <h2>Carregando...</h2>
            </div>
          </Container>
        </DashboardContent>
      </PageWrapper>
    );
  }

  // Dados padrão para novos usuários (serão substituídos por dados reais do banco futuramente)
  const name = profile.name || 'Usuário';
  const trailProgress = 0; // TODO: buscar do banco
  const questionsAnswered = 0; // TODO: buscar do banco
  const totalAccuracy = 0; // TODO: buscar do banco
  const simulationsCompleted = 0; // TODO: buscar do banco
  const studyHoursThisWeek = 0; // TODO: buscar do banco
  const currentStreak = profile.current_streak || 0;

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'video') {
      navigate('/videoaulas/1'); // Primeira videoaula
    } else if (suggestion.type === 'questions') {
      navigate('/estudo');
    } else if (suggestion.type === 'simulation') {
      navigate('/simulados');
    } else {
      navigate('/estudo');
    }
  };

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <DashboardContent>
        <Container>
          <WelcomeSection>
            <WelcomeTitle>Olá, {name}! 👋</WelcomeTitle>
            <WelcomeSubtitle>
              Você está mais perto da aprovação do que imagina. Vamos continuar?
            </WelcomeSubtitle>
          </WelcomeSection>

          {currentStreak > 0 && (
            <StreakBadge>
              🔥 {currentStreak} dias de estudo consecutivos!
            </StreakBadge>
          )}

          <ProgressSection>
            <Card.Title>Seu Progresso na Trilha</Card.Title>
            <ProgressBar
              percentage={trailProgress}
              label="Trilha de Estudo"
              height="12px"
            />
            <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
              Continue assim! Você já completou {trailProgress}% da sua trilha personalizada.
            </p>
          </ProgressSection>

          <Grid>
            <StatsCard $gradient={['#1a3a5c', '#2c5f8d']}>
              <StatValue $light>{questionsAnswered}</StatValue>
              <StatLabel $light>Questões Respondidas</StatLabel>
            </StatsCard>

            <StatsCard>
              <StatValue>{totalAccuracy}%</StatValue>
              <StatLabel>Taxa de Acerto Geral</StatLabel>
            </StatsCard>

            <StatsCard>
              <StatValue>{simulationsCompleted}</StatValue>
              <StatLabel>Simulados Concluídos</StatLabel>
            </StatsCard>

            <StatsCard>
              <StatValue>{studyHoursThisWeek}h</StatValue>
              <StatLabel>Horas Estudadas (Semana)</StatLabel>
            </StatsCard>
          </Grid>

          <SectionTitle>Continue sua jornada</SectionTitle>
          <ActionCardsGrid>
            <ActionCard onClick={() => navigate('/estudo')}>
              <ActionIcon>📚</ActionIcon>
              <ActionTitle>Continuar Trilha de Estudo</ActionTitle>
              <ActionDescription>
                Continue de onde parou e avance na sua trilha personalizada
              </ActionDescription>
              <Button variant="primary">Estudar agora</Button>
            </ActionCard>

            <ActionCard onClick={() => navigate('/simulados')}>
              <ActionIcon>✅</ActionIcon>
              <ActionTitle>Fazer Simulado Hoje</ActionTitle>
              <ActionDescription>
                Teste seus conhecimentos com um simulado completo
              </ActionDescription>
              <Button variant="secondary">Começar simulado</Button>
            </ActionCard>

            <ActionCard onClick={() => navigate('/relatorios')}>
              <ActionIcon>📊</ActionIcon>
              <ActionTitle>Ver Desempenho</ActionTitle>
              <ActionDescription>
                Analise seus relatórios e identifique pontos de melhoria
              </ActionDescription>
              <Button variant="outline">Ver relatórios</Button>
            </ActionCard>
          </ActionCardsGrid>

          <Card>
            <Card.Title>Sugestões da aprovAI para hoje</Card.Title>
            <Card.Body>
              <SuggestionsList>
                {dailySuggestions.map(suggestion => (
                  <SuggestionItem
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <SuggestionIcon>{suggestion.icon}</SuggestionIcon>
                    <SuggestionContent>
                      <SuggestionTitle>{suggestion.title}</SuggestionTitle>
                      <SuggestionDescription>{suggestion.description}</SuggestionDescription>
                    </SuggestionContent>
                    <SuggestionTime>{suggestion.estimatedTime}</SuggestionTime>
                  </SuggestionItem>
                ))}
              </SuggestionsList>
            </Card.Body>
          </Card>
        </Container>
      </DashboardContent>
    </PageWrapper>
  );
};

export default DashboardPage;
