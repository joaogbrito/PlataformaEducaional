import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import { simulations, disciplines } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const SimulationsContent = styled.div`
  padding: 2rem 0 4rem;
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
`;

const PageSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.gray};
`;

const SimulationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const SimulationCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    border-color: ${props => props.theme.colors.gold};
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

const SimulationHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const SimulationIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const SimulationTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.75rem;
`;

const SimulationDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  line-height: 1.6;
  margin-bottom: 1.5rem;
  flex: 1;
`;

const SimulationMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid ${props => props.theme.colors.lightGray};
  border-bottom: 1px solid ${props => props.theme.colors.lightGray};
  margin-bottom: 1.5rem;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const StatusBadge = styled.div`
  padding: 0.375rem 0.75rem;
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.semibold};
  background-color: ${props => props.$completed ? props.theme.colors.success + '22' : props.theme.colors.lightBlue};
  color: ${props => props.$completed ? props.theme.colors.success : props.theme.colors.darkBlue};
`;

const ScoreBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: ${props => {
    if (props.$score >= 75) return props.theme.colors.success + '22';
    if (props.$score >= 60) return props.theme.colors.warning + '22';
    return props.theme.colors.error + '22';
  }};
  color: ${props => {
    if (props.$score >= 75) return props.theme.colors.success;
    if (props.$score >= 60) return props.theme.colors.warning;
    return props.theme.colors.error;
  }};
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: 1rem;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`;

const InfoBox = styled.div`
  background-color: ${props => props.theme.colors.lightBlue};
  border-left: 4px solid ${props => props.theme.colors.darkBlue};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: 2rem;
`;

const InfoTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InfoText = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
`;

const SimulationsListPage = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <SimulationsContent>
        <Container>
          <PageHeader>
            <PageTitle>Simulados Disponíveis</PageTitle>
            <PageSubtitle>
              Teste seus conhecimentos e prepare-se para a prova da OAB
            </PageSubtitle>
          </PageHeader>

          <InfoBox>
            <InfoTitle>💡 Dica para fazer simulados</InfoTitle>
            <InfoText>
              Os simulados são a melhor forma de testar seus conhecimentos em condições reais de prova.
              Recomendamos fazer pelo menos 2 simulados por semana para melhores resultados.
              Após cada simulado, revise as questões que errou e estude os comentários.
            </InfoText>
          </InfoBox>

          <SimulationsGrid>
            {simulations.map((simulation) => (
              <SimulationCard key={simulation.id}>
                <SimulationIcon>
                  {simulation.completed ? '✅' : '📝'}
                </SimulationIcon>

                <SimulationHeader>
                  <StatusBadge $completed={simulation.completed}>
                    {simulation.completed ? 'Concluído' : 'Disponível'}
                  </StatusBadge>
                </SimulationHeader>

                <SimulationTitle>{simulation.title}</SimulationTitle>
                <SimulationDescription>{simulation.description}</SimulationDescription>

                {simulation.completed && simulation.score && (
                  <ScoreBadge $score={simulation.score}>
                    🎯 Sua nota: {simulation.score}%
                  </ScoreBadge>
                )}

                <SimulationMeta>
                  <MetaItem>
                    <span>📊</span>
                    <span>{simulation.questionsCount} questões</span>
                  </MetaItem>
                  <MetaItem>
                    <span>⏱</span>
                    <span>{simulation.duration} minutos</span>
                  </MetaItem>
                  <MetaItem>
                    <span>📚</span>
                    <span>{simulation.discipline}</span>
                  </MetaItem>
                </SimulationMeta>

                <ActionButtons>
                  {simulation.completed ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => navigate('/relatorios')}
                        style={{ flex: 1 }}
                      >
                        Ver Resultado
                      </Button>
                      <Button
                        variant="primary"
                        onClick={() => navigate(`/simulados/${simulation.id}`)}
                        style={{ flex: 1 }}
                      >
                        Refazer
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="primary"
                      onClick={() => navigate(`/simulados/${simulation.id}`)}
                      style={{ width: '100%' }}
                    >
                      Começar Simulado
                    </Button>
                  )}
                </ActionButtons>
              </SimulationCard>
            ))}
          </SimulationsGrid>

          <InfoBox style={{ marginTop: '3rem' }}>
            <InfoTitle>📈 Acompanhe sua evolução</InfoTitle>
            <InfoText>
              Após completar os simulados, acesse a página de <strong>Relatórios</strong> para ver
              sua evolução, identificar pontos de melhoria e receber recomendações personalizadas
              da aprovAI.
            </InfoText>
          </InfoBox>
        </Container>
      </SimulationsContent>
    </PageWrapper>
  );
};

export default SimulationsListPage;
