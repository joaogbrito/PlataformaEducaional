import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import { questions } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const SimulationContent = styled.div`
  padding: 2rem 0 4rem;
`;

const SimulationHeader = styled.div`
  background-color: ${props => props.theme.colors.white};
  padding: 1.5rem;
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
`;

const SimulationTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin: 0;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.xl};
  }
`;

const Timer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  background-color: ${props => props.$warning ? props.theme.colors.error + '11' : props.theme.colors.lightBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.$warning ? props.theme.colors.error : props.theme.colors.darkBlue};
`;

const SimulationLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div``;

const Sidebar = styled.div`
  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    order: -1;
  }
`;

const QuestionCard = styled(Card)``;

const QuestionNumber = styled.div`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 1rem;
`;

const QuestionStatement = styled.h2`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 2rem;
  line-height: 1.5;
`;

const AlternativesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const Alternative = styled.div`
  padding: 1rem;
  border: 2px solid ${props => props.$isSelected ? props.theme.colors.gold : props.theme.colors.lightGray};
  background-color: ${props => props.$isSelected ? props.theme.colors.lightGold : props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  gap: 1rem;
  align-items: flex-start;

  &:hover {
    border-color: ${props => props.theme.colors.gold};
    background-color: ${props => props.theme.colors.lightGold};
  }
`;

const AlternativeLabel = styled.div`
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  flex-shrink: 0;
`;

const AlternativeText = styled.div`
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.5;
  flex: 1;
`;

const NavigationButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: space-between;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const QuestionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.5rem;
  margin-top: 1rem;
`;

const QuestionButton = styled.button`
  aspect-ratio: 1;
  border: 2px solid ${props => {
    if (props.$isActive) return props.theme.colors.gold;
    if (props.$isAnswered) return props.theme.colors.darkBlue;
    return props.theme.colors.lightGray;
  }};
  background-color: ${props => {
    if (props.$isActive) return props.theme.colors.gold;
    if (props.$isAnswered) return props.theme.colors.darkBlue;
    return props.theme.colors.white;
  }};
  color: ${props => (props.$isActive || props.$isAnswered) ? props.theme.colors.white : props.theme.colors.darkBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  font-weight: ${props => props.theme.fontWeights.semibold};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const FinishButton = styled(Button)`
  width: 100%;
  margin-top: 1rem;
`;

const ProgressInfo = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background-color: ${props => props.theme.colors.lightBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  text-align: center;
`;

const ProgressText = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background-color: ${props => props.theme.colors.white};
  padding: 2.5rem;
  border-radius: ${props => props.theme.borderRadius.xl};
  max-width: 500px;
  width: 100%;
  box-shadow: ${props => props.theme.shadows.xl};
`;

const ModalTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1rem;
`;

const ModalText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
  font-size: ${props => props.theme.fontSizes.sm};
  cursor: pointer;
  margin-bottom: 1rem;
  padding: 0.5rem 0;
  transition: color 0.3s ease;

  &:hover {
    color: ${props => props.theme.colors.gold};
  }
`;

const SimulationPage = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(5400); // 90 minutos em segundos
  const [showFinishModal, setShowFinishModal] = useState(false);

  // Simular 30 questões (repetindo as 5 existentes)
  const simulationQuestions = Array(30).fill(null).map((_, index) => ({
    ...questions[index % questions.length],
    id: index + 1,
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (alternativeId) => {
    setAnswers({
      ...answers,
      [currentQuestionIndex]: alternativeId,
    });
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < simulationQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleQuestionSelect = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleFinishClick = () => {
    const unansweredCount = simulationQuestions.length - Object.keys(answers).length;
    if (unansweredCount > 0) {
      setShowFinishModal(true);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    // Calcular resultado
    const correctAnswers = simulationQuestions.filter((q, index) => {
      return answers[index] === questions[index % questions.length].correctAnswer;
    }).length;

    const score = Math.round((correctAnswers / simulationQuestions.length) * 100);

    // Redirecionar para relatórios com resultado
    navigate('/relatorios', { state: { simulationScore: score } });
  };

  const currentQuestion = simulationQuestions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const isTimeWarning = timeRemaining < 600; // Menos de 10 minutos

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <SimulationContent>
        <Container>
          <SimulationHeader>
            <SimulationTitle>Simulado - 1ª Fase OAB (30 questões)</SimulationTitle>
            <Timer $warning={isTimeWarning}>
              ⏱ {formatTime(timeRemaining)}
            </Timer>
          </SimulationHeader>

          <SimulationLayout>
            <MainContent>
              <QuestionCard>
                <QuestionNumber>
                  Questão {currentQuestionIndex + 1} de {simulationQuestions.length}
                </QuestionNumber>

                <QuestionStatement>{currentQuestion.statement}</QuestionStatement>

                <AlternativesList>
                  {currentQuestion.alternatives.map((alt) => (
                    <Alternative
                      key={alt.id}
                      $isSelected={answers[currentQuestionIndex] === alt.id}
                      onClick={() => handleSelectAnswer(alt.id)}
                    >
                      <AlternativeLabel>{alt.id})</AlternativeLabel>
                      <AlternativeText>{alt.text}</AlternativeText>
                    </Alternative>
                  ))}
                </AlternativesList>

                <NavigationButtons>
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                  >
                    ← Anterior
                  </Button>
                  {currentQuestionIndex < simulationQuestions.length - 1 ? (
                    <Button
                      variant="primary"
                      onClick={handleNext}
                    >
                      Próxima →
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      onClick={handleFinishClick}
                    >
                      Finalizar Simulado
                    </Button>
                  )}
                </NavigationButtons>
              </QuestionCard>
            </MainContent>

            <Sidebar>
              <Card>
                <Card.Title>Navegação</Card.Title>
                <Card.Body>
                  <QuestionGrid>
                    {simulationQuestions.map((_, index) => (
                      <QuestionButton
                        key={index}
                        $isActive={index === currentQuestionIndex}
                        $isAnswered={answers[index] !== undefined}
                        onClick={() => handleQuestionSelect(index)}
                      >
                        {index + 1}
                      </QuestionButton>
                    ))}
                  </QuestionGrid>

                  <ProgressInfo>
                    <ProgressText>
                      {answeredCount} de {simulationQuestions.length} respondidas
                    </ProgressText>
                  </ProgressInfo>

                  <FinishButton
                    variant="secondary"
                    onClick={handleFinishClick}
                  >
                    Finalizar Simulado
                  </FinishButton>
                </Card.Body>
              </Card>
            </Sidebar>
          </SimulationLayout>
        </Container>
      </SimulationContent>

      <Modal $isOpen={showFinishModal}>
        <ModalContent>
          <ModalTitle>Finalizar Simulado?</ModalTitle>
          <ModalText>
            Você ainda tem {simulationQuestions.length - answeredCount} questões em branco.
            Tem certeza que deseja finalizar o simulado?
          </ModalText>
          <ModalButtons>
            <Button variant="outline" onClick={() => setShowFinishModal(false)}>
              Continuar
            </Button>
            <Button variant="primary" onClick={handleFinish}>
              Sim, finalizar
            </Button>
          </ModalButtons>
        </ModalContent>
      </Modal>
    </PageWrapper>
  );
};

export default SimulationPage;
