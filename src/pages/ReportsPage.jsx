import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { userProgress, performanceHistory } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const ReportsContent = styled.div`
  padding: 2rem 0 4rem;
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
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(Card)`
  text-align: center;
`;

const StatIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const PerformanceChart = styled.div`
  margin-top: 2rem;
`;

const ChartBars = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.5rem;
  height: 250px;
  padding: 1rem 0;
  border-bottom: 2px solid ${props => props.theme.colors.lightGray};
`;

const Bar = styled.div`
  flex: 1;
  background: linear-gradient(to top, ${props => props.theme.colors.darkBlue}, ${props => props.theme.colors.gold});
  border-radius: ${props => props.theme.borderRadius.sm} ${props => props.theme.borderRadius.sm} 0 0;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
  height: ${props => props.$height}%;
  min-height: 20px;

  &:hover {
    opacity: 0.8;
    transform: translateY(-4px);
  }
`;

const BarLabel = styled.div`
  position: absolute;
  top: -1.5rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: ${props => props.theme.fontSizes.xs};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  white-space: nowrap;
`;

const BarName = styled.div`
  margin-top: 0.5rem;
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
  text-align: center;
`;

const DisciplinesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const DisciplineItem = styled.div``;

const DisciplineHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const DisciplineName = styled.div`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.darkBlue};
`;

const DisciplineStats = styled.div`
  display: flex;
  gap: 1.5rem;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
`;

const InsightCard = styled(Card)`
  background-color: ${props => {
    if (props.$type === 'success') return props.theme.colors.success + '11';
    if (props.$type === 'warning') return props.theme.colors.warning + '11';
    return props.theme.colors.lightBlue;
  }};
  border-left: 4px solid ${props => {
    if (props.$type === 'success') return props.theme.colors.success;
    if (props.$type === 'warning') return props.theme.colors.warning;
    return props.theme.colors.darkBlue;
  }};
`;

const InsightTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InsightText = styled.p`
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
`;

const InsightsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
`;

const MotivationalBanner = styled.div`
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue}, ${props => props.theme.colors.mediumBlue});
  color: ${props => props.theme.colors.white};
  padding: 2.5rem;
  border-radius: ${props => props.theme.borderRadius.lg};
  text-align: center;
  margin-bottom: 2rem;
`;

const BannerTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: 0.75rem;
`;

const BannerText = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  opacity: 0.95;
`;

const ReportsPage = () => {
  const location = useLocation();
  const simulationScore = location.state?.simulationScore;

  // Encontrar melhor e pior disciplina
  const sortedByAccuracy = [...userProgress.disciplineStats].sort((a, b) => b.accuracy - a.accuracy);
  const bestDiscipline = sortedByAccuracy[0];
  const worstDiscipline = sortedByAccuracy[sortedByAccuracy.length - 1];

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <ReportsContent>
        <Container>
          <PageTitle>Relatórios de Desempenho</PageTitle>
          <PageSubtitle>
            Acompanhe sua evolução e identifique pontos de melhoria
          </PageSubtitle>

          {simulationScore && (
            <MotivationalBanner>
              <BannerTitle>🎉 Simulado Concluído!</BannerTitle>
              <BannerText>
                Você acertou {simulationScore}% das questões. Continue estudando e sua nota só vai melhorar!
              </BannerText>
            </MotivationalBanner>
          )}

          <Grid>
            <StatCard>
              <StatIcon>📊</StatIcon>
              <StatValue>{userProgress.totalAccuracy}%</StatValue>
              <StatLabel>Taxa de Acerto Geral</StatLabel>
            </StatCard>

            <StatCard>
              <StatIcon>📝</StatIcon>
              <StatValue>{userProgress.questionsAnswered}</StatValue>
              <StatLabel>Questões Respondidas</StatLabel>
            </StatCard>

            <StatCard>
              <StatIcon>✅</StatIcon>
              <StatValue>{userProgress.simulationsCompleted}</StatValue>
              <StatLabel>Simulados Concluídos</StatLabel>
            </StatCard>

            <StatCard>
              <StatIcon>🔥</StatIcon>
              <StatValue>{userProgress.currentStreak}</StatValue>
              <StatLabel>Dias Consecutivos</StatLabel>
            </StatCard>
          </Grid>

          <Card>
            <Card.Title>Evolução da Taxa de Acerto</Card.Title>
            <Card.Body>
              <PerformanceChart>
                <ChartBars>
                  {performanceHistory.map((item, index) => (
                    <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Bar $height={item.score}>
                        <BarLabel>{item.score}%</BarLabel>
                      </Bar>
                      <BarName>{item.exam.replace('Simulado ', '')}</BarName>
                    </div>
                  ))}
                </ChartBars>
              </PerformanceChart>
            </Card.Body>
          </Card>

          <Card style={{ marginTop: '2rem' }}>
            <Card.Title>Desempenho por Disciplina</Card.Title>
            <Card.Body>
              <DisciplinesList>
                {userProgress.disciplineStats.map((discipline) => (
                  <DisciplineItem key={discipline.disciplineId}>
                    <DisciplineHeader>
                      <DisciplineName>{discipline.name}</DisciplineName>
                      <DisciplineStats>
                        <span>📝 {discipline.questionsAnswered} questões</span>
                        <span>✓ {discipline.accuracy}% de acerto</span>
                      </DisciplineStats>
                    </DisciplineHeader>
                    <ProgressBar
                      percentage={discipline.accuracy}
                      showPercentage={false}
                      height="10px"
                    />
                  </DisciplineItem>
                ))}
              </DisciplinesList>
            </Card.Body>
          </Card>

          <InsightsList>
            <InsightCard $type="success">
              <InsightTitle>
                🎯 Seu Ponto Forte
              </InsightTitle>
              <InsightText>
                Você está indo muito bem em <strong>{bestDiscipline.name}</strong>, com {bestDiscipline.accuracy}% de acerto!
                Continue praticando para manter esse desempenho excelente.
              </InsightText>
            </InsightCard>

            <InsightCard $type="warning">
              <InsightTitle>
                📚 Precisa de Atenção
              </InsightTitle>
              <InsightText>
                <strong>{worstDiscipline.name}</strong> precisa de mais dedicação. Sua taxa de acerto está em {worstDiscipline.accuracy}%.
                Recomendamos revisar as videoaulas e fazer mais questões sobre este tema.
              </InsightText>
            </InsightCard>

            <InsightCard>
              <InsightTitle>
                💡 Dica da aprovAI
              </InsightTitle>
              <InsightText>
                Baseado no seu ritmo de estudos, recomendamos fazer pelo menos 2 simulados por semana
                para consolidar o conhecimento e ganhar mais confiança para a prova.
              </InsightText>
            </InsightCard>

            <MotivationalBanner style={{ marginTop: '1rem' }}>
              <BannerTitle>Continue assim! Você está no caminho certo 🚀</BannerTitle>
              <BannerText>
                Pequenos avanços diários geram grandes resultados na prova.
                Sua dedicação está te aproximando cada vez mais da aprovação!
              </BannerText>
            </MotivationalBanner>
          </InsightsList>
        </Container>
      </ReportsContent>
    </PageWrapper>
  );
};

export default ReportsPage;
