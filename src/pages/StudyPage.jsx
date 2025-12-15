import { useState } from 'react';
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

const StudyContent = styled.div`
  padding: 2rem 0 4rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 1.5rem 0 3rem;
  }
`;

const StudyLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div``;

const Sidebar = styled.div`
  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    display: none;
  }
`;

const QuestionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const QuestionMeta = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const MetaBadge = styled.span`
  padding: 0.375rem 0.75rem;
  background-color: ${props => {
    if (props.$type === 'discipline') return props.theme.colors.lightBlue;
    if (props.$type === 'difficulty-básico') return props.theme.colors.success + '22';
    if (props.$type === 'difficulty-intermediário') return props.theme.colors.warning + '22';
    if (props.$type === 'difficulty-avançado') return props.theme.colors.error + '22';
    return props.theme.colors.lightGray;
  }};
  color: ${props => {
    if (props.$type === 'discipline') return props.theme.colors.darkBlue;
    if (props.$type === 'difficulty-básico') return props.theme.colors.success;
    if (props.$type === 'difficulty-intermediário') return props.theme.colors.warning;
    if (props.$type === 'difficulty-avançado') return props.theme.colors.error;
    return props.theme.colors.gray;
  }};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const QuestionCard = styled(Card)`
  margin-bottom: 2rem;
`;

const QuestionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1.5rem;
  line-height: 1.4;
`;

const AlternativesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem 0;
`;

const Alternative = styled.div`
  padding: 1.25rem;
  border: 2px solid ${props => {
    if (props.$isSelected && props.$isAnswered && props.$isCorrect) return props.theme.colors.success;
    if (props.$isSelected && props.$isAnswered && !props.$isCorrect) return props.theme.colors.error;
    if (props.$isAnswered && props.$isCorrect) return props.theme.colors.success;
    if (props.$isSelected) return props.theme.colors.gold;
    return props.theme.colors.lightGray;
  }};
  background-color: ${props => {
    if (props.$isSelected && props.$isAnswered && props.$isCorrect) return props.theme.colors.success + '11';
    if (props.$isSelected && props.$isAnswered && !props.$isCorrect) return props.theme.colors.error + '11';
    if (props.$isAnswered && props.$isCorrect) return props.theme.colors.success + '11';
    if (props.$isSelected) return props.theme.colors.lightGold;
    return props.theme.colors.white;
  }};
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: ${props => props.$isAnswered ? 'default' : 'pointer'};
  transition: all 0.3s ease;
  display: flex;
  align-items: flex-start;
  gap: 1rem;

  &:hover {
    ${props => !props.$isAnswered && `
      border-color: ${props.theme.colors.gold};
      background-color: ${props.theme.colors.lightGold};
    `}
  }
`;

const AlternativeLabel = styled.div`
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  font-size: ${props => props.theme.fontSizes.lg};
  flex-shrink: 0;
`;

const AlternativeText = styled.div`
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
  flex: 1;
`;

const ExplanationCard = styled(Card)`
  background-color: ${props => props.$isCorrect ? props.theme.colors.success + '11' : props.theme.colors.error + '11'};
  border-left: 4px solid ${props => props.$isCorrect ? props.theme.colors.success : props.theme.colors.error};
`;

const ExplanationTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.$isCorrect ? props.theme.colors.success : props.theme.colors.error};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ExplanationText = styled.p`
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const StatsBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: ${props => props.theme.colors.lightBlue};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
`;

const RelatedQuestions = styled(Card)``;

const QuestionItem = styled.div`
  padding: 1rem;
  border-left: 3px solid ${props => props.$isActive ? props.theme.colors.gold : props.theme.colors.lightGray};
  background-color: ${props => props.$isActive ? props.theme.colors.lightGold : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 0.75rem;
  border-radius: ${props => props.theme.borderRadius.sm};

  &:hover {
    background-color: ${props => props.theme.colors.lightBlue};
    border-left-color: ${props => props.theme.colors.darkBlue};
  }
`;

const QuestionItemTitle = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.25rem;
`;

const QuestionItemMeta = styled.div`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
`;

const StudyPage = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleSelectAnswer = (alternativeId) => {
    if (!isAnswered) {
      setSelectedAnswer(alternativeId);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer) {
      setIsAnswered(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      alert('Você completou todas as questões disponíveis!');
    }
  };

  const handleQuestionSelect = (index) => {
    setCurrentQuestionIndex(index);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <StudyContent>
        <Container>
          <StudyLayout>
            <MainContent>
              <QuestionHeader>
                <div>
                  <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: '#1a3a5c', marginBottom: '0.5rem' }}>
                    Questões Comentadas
                  </h1>
                  <p style={{ color: '#6b7280' }}>
                    Questão {currentQuestionIndex + 1} de {questions.length}
                  </p>
                </div>
                <QuestionMeta>
                  <MetaBadge $type="discipline">{currentQuestion.discipline}</MetaBadge>
                  <MetaBadge $type={`difficulty-${currentQuestion.difficulty}`}>
                    {currentQuestion.difficulty}
                  </MetaBadge>
                </QuestionMeta>
              </QuestionHeader>

              <QuestionCard>
                <QuestionTitle>{currentQuestion.statement}</QuestionTitle>

                <AlternativesList>
                  {currentQuestion.alternatives.map((alt) => (
                    <Alternative
                      key={alt.id}
                      $isSelected={selectedAnswer === alt.id}
                      $isAnswered={isAnswered}
                      $isCorrect={alt.id === currentQuestion.correctAnswer}
                      onClick={() => handleSelectAnswer(alt.id)}
                    >
                      <AlternativeLabel>{alt.id})</AlternativeLabel>
                      <AlternativeText>{alt.text}</AlternativeText>
                      {isAnswered && alt.id === currentQuestion.correctAnswer && <span>✓</span>}
                    </Alternative>
                  ))}
                </AlternativesList>

                {!isAnswered && (
                  <Button
                    variant="primary"
                    size="large"
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer}
                  >
                    Responder
                  </Button>
                )}
              </QuestionCard>

              {isAnswered && (
                <>
                  <ExplanationCard $isCorrect={isCorrect}>
                    <ExplanationTitle $isCorrect={isCorrect}>
                      {isCorrect ? '✓ Resposta Correta!' : '✗ Resposta Incorreta'}
                    </ExplanationTitle>
                    <ExplanationText>
                      <strong>Alternativa correta: {currentQuestion.correctAnswer}</strong>
                    </ExplanationText>
                    <ExplanationText>{currentQuestion.explanation}</ExplanationText>
                    <StatsBadge>
                      📊 {currentQuestion.studentsAccuracy}% dos alunos acertaram esta questão
                    </StatsBadge>
                  </ExplanationCard>

                  <ActionButtons>
                    <Button
                      variant="primary"
                      size="large"
                      onClick={handleNextQuestion}
                    >
                      {currentQuestionIndex < questions.length - 1 ? 'Próxima Questão →' : 'Finalizar'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate('/relatorios')}
                    >
                      Ver Meu Desempenho
                    </Button>
                  </ActionButtons>
                </>
              )}
            </MainContent>

            <Sidebar>
              <RelatedQuestions>
                <Card.Title>Questões Disponíveis</Card.Title>
                <Card.Body>
                  {questions.map((q, index) => (
                    <QuestionItem
                      key={q.id}
                      $isActive={index === currentQuestionIndex}
                      onClick={() => handleQuestionSelect(index)}
                    >
                      <QuestionItemTitle>Questão {index + 1}</QuestionItemTitle>
                      <QuestionItemMeta>{q.discipline}</QuestionItemMeta>
                    </QuestionItem>
                  ))}
                </Card.Body>
              </RelatedQuestions>
            </Sidebar>
          </StudyLayout>
        </Container>
      </StudyContent>
    </PageWrapper>
  );
};

export default StudyPage;
