import { useState } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { userProgress } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.offWhite};
`;

const ProfileContent = styled.div`
  padding: 2rem 0 4rem;
`;

const PageTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 2rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.laptop}) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled(Card)`
  text-align: center;
  height: fit-content;
`;

const Avatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue}, ${props => props.theme.colors.gold});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin: 0 auto 1rem;
  color: ${props => props.theme.colors.white};
`;

const ProfileName = styled.h2`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;
`;

const ProfileEmail = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 1.5rem;
`;

const StatItem = styled.div`
  padding: 1rem;
  background-color: ${props => props.theme.colors.offWhite};
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: 0.75rem;
`;

const StatLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 0.25rem;
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1.5rem;
`;

const ProfilePage = () => {
  const [formData, setFormData] = useState({
    name: userProgress.name,
    email: userProgress.email,
    hoursPerDay: userProgress.studyGoal.hoursPerDay,
    daysPerWeek: userProgress.studyGoal.daysPerWeek,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Perfil atualizado com sucesso!');
  };

  return (
    <PageWrapper>
      <Header variant="dashboard" />
      <ProfileContent>
        <Container>
          <PageTitle>Meu Perfil</PageTitle>

          <Grid>
            <div>
              <ProfileCard>
                <Avatar>👤</Avatar>
                <ProfileName>{userProgress.name}</ProfileName>
                <ProfileEmail>{userProgress.email}</ProfileEmail>

                <StatItem>
                  <StatLabel>Sequência de Estudos</StatLabel>
                  <StatValue>🔥 {userProgress.currentStreak} dias</StatValue>
                </StatItem>

                <StatItem>
                  <StatLabel>Taxa de Acerto</StatLabel>
                  <StatValue>{userProgress.totalAccuracy}%</StatValue>
                </StatItem>

                <StatItem>
                  <StatLabel>Progresso na Trilha</StatLabel>
                  <StatValue>{userProgress.trailProgress}%</StatValue>
                </StatItem>
              </ProfileCard>
            </div>

            <div>
              <Card>
                <Section>
                  <SectionTitle>Informações Pessoais</SectionTitle>
                  <Form onSubmit={handleSubmit}>
                    <Input
                      label="Nome Completo"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />

                    <Input
                      label="E-mail"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                    <Button type="submit" variant="primary">
                      Salvar Alterações
                    </Button>
                  </Form>
                </Section>
              </Card>

              <Card style={{ marginTop: '2rem' }}>
                <Section>
                  <SectionTitle>Metas de Estudo</SectionTitle>
                  <Form onSubmit={handleSubmit}>
                    <Input
                      label="Horas de estudo por dia"
                      name="hoursPerDay"
                      type="number"
                      min="1"
                      max="12"
                      value={formData.hoursPerDay}
                      onChange={handleChange}
                      hint="Quantas horas você pretende estudar por dia?"
                    />

                    <Input
                      label="Dias de estudo por semana"
                      name="daysPerWeek"
                      type="number"
                      min="1"
                      max="7"
                      value={formData.daysPerWeek}
                      onChange={handleChange}
                      hint="Quantos dias por semana você vai dedicar aos estudos?"
                    />

                    <Button type="submit" variant="primary">
                      Atualizar Metas
                    </Button>
                  </Form>
                </Section>
              </Card>
            </div>
          </Grid>
        </Container>
      </ProfileContent>
    </PageWrapper>
  );
};

export default ProfilePage;
