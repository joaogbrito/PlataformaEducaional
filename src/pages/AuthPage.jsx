import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Container from '../components/Container';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../contexts/AuthContext';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue} 0%, ${props => props.theme.colors.mediumBlue} 100%);
  padding: 2rem 1rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 1rem 0.5rem;
    align-items: flex-start;
  }
`;

const AuthCard = styled.div`
  background-color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow: ${props => props.theme.shadows.xl};
  padding: 3rem;
  width: 100%;
  max-width: 480px;
  margin: auto;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 2.5rem 2rem;
    max-width: 90%;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 2rem 1.25rem;
    max-width: 95%;
    margin: 1rem auto;
    border-radius: ${props => props.theme.borderRadius.lg};
  }

  @media (max-width: 360px) {
    padding: 1.5rem 1rem;
    max-width: 98%;
  }
`;

const Logo = styled.div`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  text-align: center;
  margin-bottom: 0.5rem;

  span:first-child {
    color: ${props => props.theme.colors.darkBlue};
  }

  span:last-child {
    color: ${props => props.theme.colors.gold};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['2xl']};
  }
`;

const Tagline = styled.p`
  text-align: center;
  color: ${props => props.theme.colors.gray};
  font-size: ${props => props.theme.fontSizes.sm};
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.xs};
    margin-bottom: 1.5rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  border-bottom: 2px solid ${props => props.theme.colors.lightGray};
`;

const Tab = styled.button`
  flex: 1;
  padding: 0.75rem 1rem;
  background: none;
  border: none;
  font-size: ${props => props.theme.fontSizes.base};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.$active ? props.theme.colors.darkBlue : props.theme.colors.gray};
  border-bottom: 3px solid ${props => props.$active ? props.theme.colors.gold : 'transparent'};
  margin-bottom: -2px;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    color: ${props => props.theme.colors.darkBlue};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const WelcomeText = styled.h2`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.5rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.xl};
  }
`;

const SubText = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  margin-bottom: 1.5rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.xs};
    margin-bottom: 1rem;
  }
`;

const ForgotPassword = styled.a`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.mediumBlue};
  text-align: right;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: ${props => props.theme.colors.gold};
  }
`;

const LoginLink = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};

  a {
    color: ${props => props.theme.colors.mediumBlue};
    font-weight: ${props => props.theme.fontWeights.semibold};
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
      color: ${props => props.theme.colors.gold};
    }
  }
`;

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, signIn, signUp } = useAuth();

  // Redirecionar se já estiver autenticado
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateLogin = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'A senha deve ter no mínimo 6 caracteres';
    }

    return newErrors;
  };

  const validateSignup = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'A senha deve ter no mínimo 6 caracteres';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirme sua senha';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'As senhas não coincidem';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = activeTab === 'login' ? validateLogin() : validateSignup();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      if (activeTab === 'login') {
        // Login
        const { data, error } = await signIn(formData.email, formData.password);

        if (error) {
          setErrors({
            email: error.message === 'Invalid login credentials'
              ? 'E-mail ou senha incorretos'
              : 'Erro ao fazer login. Tente novamente.'
          });
          return;
        }

        // Navegação será feita automaticamente pelo useEffect
      } else {
        // Cadastro
        const { data, error } = await signUp(formData.email, formData.password, formData.name);

        if (error) {
          if (error.message.includes('already registered')) {
            setErrors({ email: 'Este e-mail já está cadastrado' });
          } else {
            setErrors({ email: 'Erro ao criar conta. Tente novamente.' });
          }
          return;
        }

        // Mostrar mensagem de confirmação de e-mail se necessário
        if (data?.user && !data?.session) {
          alert('Conta criada! Por favor, verifique seu e-mail para confirmar o cadastro.');
        }
      }
    } catch (error) {
      console.error('Erro:', error);
      setErrors({ email: 'Erro inesperado. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <Container>
        <AuthCard>
          <Logo>
            <span>aprov</span><span>AI</span>
          </Logo>
          <Tagline>Sua jornada inteligente rumo à aprovação na OAB</Tagline>

          <TabContainer>
            <Tab
              $active={activeTab === 'login'}
              onClick={() => setActiveTab('login')}
              type="button"
            >
              Entrar
            </Tab>
            <Tab
              $active={activeTab === 'signup'}
              onClick={() => setActiveTab('signup')}
              type="button"
            >
              Criar conta
            </Tab>
          </TabContainer>

          {activeTab === 'login' ? (
            <>
              <WelcomeText>Bem-vindo de volta!</WelcomeText>
              <SubText>Acesse sua conta e continue de onde parou.</SubText>

              <Form onSubmit={handleSubmit}>
                <Input
                  label="E-mail"
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <div>
                  <Input
                    label="Senha"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                  />
                  <ForgotPassword onClick={() => alert('Funcionalidade em desenvolvimento')}>
                    Esqueceu sua senha?
                  </ForgotPassword>
                </div>

                <Button type="submit" variant="primary" size="large" style={{ marginTop: '0.5rem' }} disabled={loading}>
                  {loading ? 'Entrando...' : 'Entrar'}
                </Button>
              </Form>
            </>
          ) : (
            <>
              <WelcomeText>Crie sua conta grátis</WelcomeText>
              <SubText>E comece sua jornada rumo à aprovação hoje mesmo.</SubText>

              <Form onSubmit={handleSubmit}>
                <Input
                  label="Nome completo"
                  type="text"
                  name="name"
                  placeholder="João da Silva"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                />

                <Input
                  label="E-mail"
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <Input
                  label="Senha"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  hint="Mínimo de 6 caracteres"
                />

                <Input
                  label="Confirmar senha"
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                />

                <Button type="submit" variant="primary" size="large" style={{ marginTop: '0.5rem' }} disabled={loading}>
                  {loading ? 'Criando conta...' : 'Criar conta'}
                </Button>
              </Form>
            </>
          )}

          <LoginLink>
            <a onClick={() => navigate('/')}>
              ← Voltar para a página inicial
            </a>
          </LoginLink>
        </AuthCard>
      </Container>
    </PageWrapper>
  );
};

export default AuthPage;
