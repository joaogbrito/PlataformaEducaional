import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../contexts/AuthContext';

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
  const { profile, user, updateProfile, updatePassword, loading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    hoursPerDay: 3,
    daysPerWeek: 6,
  });
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState({});

  // Atualizar formData quando profile carregar
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || user?.email || '',
        hoursPerDay: profile.study_hours_per_day || 3,
        daysPerWeek: profile.study_days_per_week || 6,
      });
    }
  }, [profile, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
    if (passwordErrors[name]) {
      setPasswordErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await updateProfile({
        name: formData.name,
        study_hours_per_day: parseInt(formData.hoursPerDay),
        study_days_per_week: parseInt(formData.daysPerWeek),
      });

      if (error) {
        alert('Erro ao atualizar perfil: ' + error.message);
      } else {
        alert('Perfil atualizado com sucesso!');
      }
    } catch (error) {
      alert('Erro ao atualizar perfil');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!passwordData.newPassword) {
      errors.newPassword = 'Nova senha é obrigatória';
    } else if (passwordData.newPassword.length < 6) {
      errors.newPassword = 'A senha deve ter no mínimo 6 caracteres';
    }

    if (!passwordData.confirmPassword) {
      errors.confirmPassword = 'Confirme a nova senha';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'As senhas não coincidem';
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setPasswordLoading(true);

    try {
      const { error } = await updatePassword(passwordData.newPassword);

      if (error) {
        alert('Erro ao atualizar senha: ' + error.message);
      } else {
        alert('Senha atualizada com sucesso!');
        setPasswordData({ newPassword: '', confirmPassword: '' });
      }
    } catch (error) {
      alert('Erro ao atualizar senha');
      console.error(error);
    } finally {
      setPasswordLoading(false);
    }
  };

  // Mostrar loading enquanto carrega os dados
  if (authLoading || !profile) {
    return (
      <PageWrapper>
        <Header variant="dashboard" />
        <ProfileContent>
          <Container>
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <h2>Carregando...</h2>
            </div>
          </Container>
        </ProfileContent>
      </PageWrapper>
    );
  }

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
                <ProfileName>{profile.name || 'Usuário'}</ProfileName>
                <ProfileEmail>{profile.email || user?.email}</ProfileEmail>

                <StatItem>
                  <StatLabel>Sequência de Estudos</StatLabel>
                  <StatValue>🔥 {profile.current_streak || 0} dias</StatValue>
                </StatItem>

                <StatItem>
                  <StatLabel>Taxa de Acerto</StatLabel>
                  <StatValue>0%</StatValue>
                </StatItem>

                <StatItem>
                  <StatLabel>Progresso na Trilha</StatLabel>
                  <StatValue>0%</StatValue>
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
                      disabled
                      hint="O e-mail não pode ser alterado"
                    />

                    <Button type="submit" variant="primary" disabled={loading}>
                      {loading ? 'Salvando...' : 'Salvar Alterações'}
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

                    <Button type="submit" variant="primary" disabled={loading}>
                      {loading ? 'Atualizando...' : 'Atualizar Metas'}
                    </Button>
                  </Form>
                </Section>
              </Card>

              <Card style={{ marginTop: '2rem' }}>
                <Section>
                  <SectionTitle>Alterar Senha</SectionTitle>
                  <Form onSubmit={handlePasswordSubmit}>
                    <Input
                      label="Nova senha"
                      name="newPassword"
                      type="password"
                      placeholder="••••••••"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      error={passwordErrors.newPassword}
                      hint="Mínimo de 6 caracteres"
                    />

                    <Input
                      label="Confirmar nova senha"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      error={passwordErrors.confirmPassword}
                    />

                    <Button type="submit" variant="primary" disabled={passwordLoading}>
                      {passwordLoading ? 'Alterando...' : 'Alterar Senha'}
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
