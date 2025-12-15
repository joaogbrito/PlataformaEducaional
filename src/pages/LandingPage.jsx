import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Container from '../components/Container';
import Button from '../components/Button';
import Card from '../components/Card';
import { testimonials } from '../data/mockData';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue} 0%, ${props => props.theme.colors.mediumBlue} 100%);
  color: ${props => props.theme.colors.white};
  padding: 6rem 0;
  text-align: center;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 4rem 0;
  }
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['5xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  margin-bottom: 1.5rem;
  line-height: 1.1;

  span {
    color: ${props => props.theme.colors.gold};
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const HeroSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.xl};
  margin-bottom: 2.5rem;
  opacity: 0.95;
  line-height: 1.6;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const HeroIllustration = styled.div`
  margin-top: 3rem;
  font-size: 8rem;
  opacity: 0.2;
`;

const Section = styled.section`
  padding: 5rem 0;
  background-color: ${props => props.$bgColor || props.theme.colors.white};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: 3rem 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  text-align: center;
  margin-bottom: 1rem;
  color: ${props => props.theme.colors.darkBlue};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const SectionSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  text-align: center;
  color: ${props => props.theme.colors.gray};
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const BenefitCard = styled(Card)`
  text-align: center;
  padding: 2rem;
`;

const BenefitIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const BenefitTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.75rem;
`;

const BenefitText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.gray};
  line-height: 1.6;
`;

const StepsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  position: relative;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  text-align: center;
  position: relative;
`;

const StepNumber = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue}, ${props => props.theme.colors.gold});
  color: ${props => props.theme.colors.white};
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
`;

const StepTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.75rem;
`;

const StepText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.gray};
  line-height: 1.6;
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const TestimonialCard = styled(Card)`
  text-align: center;
`;

const TestimonialPhoto = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 1rem;
  border: 3px solid ${props => props.theme.colors.gold};
`;

const TestimonialText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
  margin-bottom: 1rem;
  font-style: italic;
`;

const TestimonialAuthor = styled.div`
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 0.25rem;
`;

const TestimonialExam = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gold};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const CTASection = styled(Section)`
  background: linear-gradient(135deg, ${props => props.theme.colors.darkBlue} 0%, ${props => props.theme.colors.mediumBlue} 100%);
  color: ${props => props.theme.colors.white};
  text-align: center;
`;

const CTATitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.white};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const CTAText = styled.p`
  font-size: ${props => props.theme.fontSizes.xl};
  margin-bottom: 2rem;
  opacity: 0.95;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const GuaranteeSection = styled.div`
  background-color: ${props => props.theme.colors.lightGold};
  padding: 2.5rem;
  border-radius: ${props => props.theme.borderRadius.lg};
  margin-top: 3rem;
  border-left: 4px solid ${props => props.theme.colors.gold};
`;

const GuaranteeTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin-bottom: 1rem;
`;

const GuaranteeText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.darkBlue};
  line-height: 1.6;
`;

const LandingPage = () => {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: '🎯',
      title: 'Trilhas de Estudo Personalizadas',
      text: 'Estude de forma inteligente com um plano criado especialmente para você, baseado no seu tempo disponível e nível de conhecimento.'
    },
    {
      icon: '📚',
      title: 'Banco de Questões Comentadas',
      text: 'Acesse milhares de questões da OAB com comentários detalhados de professores especialistas.'
    },
    {
      icon: '✅',
      title: 'Simulados com Correção Automática',
      text: 'Pratique em ambiente real de prova e receba feedback instantâneo sobre seu desempenho.'
    },
    {
      icon: '📊',
      title: 'Relatórios de Desempenho',
      text: 'Acompanhe sua evolução em tempo real e identifique pontos de melhoria com gráficos detalhados.'
    },
    {
      icon: '🎥',
      title: 'Videoaulas Focadas na OAB',
      text: 'Aprenda com aulas objetivas e direto ao ponto, alinhadas com o edital da 1ª fase.'
    },
    {
      icon: '🤖',
      title: 'Inteligência Artificial',
      text: 'Nossa IA analisa seu desempenho e sugere as melhores atividades para acelerar sua aprovação.'
    }
  ];

  const steps = [
    {
      number: 1,
      title: 'Crie sua conta',
      text: 'Cadastre-se gratuitamente em menos de 1 minuto e tenha acesso à plataforma.'
    },
    {
      number: 2,
      title: 'Responda algumas perguntas',
      text: 'Conte-nos sobre seu tempo disponível e nível de conhecimento para personalizar sua trilha.'
    },
    {
      number: 3,
      title: 'Siga sua trilha diária',
      text: 'Estude com foco seguindo as atividades sugeridas pela aprovAI todos os dias.'
    },
    {
      number: 4,
      title: 'Acompanhe sua evolução',
      text: 'Faça simulados, analise relatórios e veja sua taxa de acerto crescer até a aprovação.'
    }
  ];

  return (
    <PageWrapper>
      <Header variant="landing" />

      <HeroSection>
        <Container>
          <HeroContent>
            <HeroTitle>
              Passe na 1ª fase da OAB com a força da <span>Inteligência Artificial</span>
            </HeroTitle>
            <HeroSubtitle>
              Trilhas personalizadas, questões comentadas e simulados inteligentes em um só lugar.
              Sua aprovação começa aqui.
            </HeroSubtitle>
            <HeroButtons>
              <Button
                variant="secondary"
                size="large"
                onClick={() => navigate('/auth')}
              >
                Comece sua jornada rumo à aprovação
              </Button>
              <Button
                variant="outline"
                size="large"
                onClick={() => document.getElementById('como-funciona').scrollIntoView({ behavior: 'smooth' })}
                style={{ color: 'white', borderColor: 'white' }}
              >
                Ver como funciona
              </Button>
            </HeroButtons>
            <HeroIllustration>⚖️</HeroIllustration>
          </HeroContent>
        </Container>
      </HeroSection>

      <Section id="recursos">
        <Container>
          <SectionTitle>Por que escolher a aprovAI?</SectionTitle>
          <SectionSubtitle>
            Recursos desenvolvidos especialmente para quem quer ser aprovado na OAB
          </SectionSubtitle>
          <BenefitsGrid>
            {benefits.map((benefit, index) => (
              <BenefitCard key={index}>
                <BenefitIcon>{benefit.icon}</BenefitIcon>
                <BenefitTitle>{benefit.title}</BenefitTitle>
                <BenefitText>{benefit.text}</BenefitText>
              </BenefitCard>
            ))}
          </BenefitsGrid>
        </Container>
      </Section>

      <Section id="como-funciona" $bgColor="#f9fafb">
        <Container>
          <SectionTitle>Como funciona a aprovAI?</SectionTitle>
          <SectionSubtitle>
            4 passos simples para transformar sua preparação
          </SectionSubtitle>
          <StepsContainer>
            {steps.map((step) => (
              <StepCard key={step.number}>
                <StepNumber>{step.number}</StepNumber>
                <StepTitle>{step.title}</StepTitle>
                <StepText>{step.text}</StepText>
              </StepCard>
            ))}
          </StepsContainer>

          <GuaranteeSection>
            <GuaranteeTitle>✨ Conteúdo Alinhado com o Edital da OAB</GuaranteeTitle>
            <GuaranteeText>
              Todo o nosso material é cuidadosamente elaborado seguindo o edital oficial da OAB.
              Você estuda apenas o que realmente cai na prova, sem perder tempo com conteúdo desnecessário.
            </GuaranteeText>
          </GuaranteeSection>
        </Container>
      </Section>

      <Section id="depoimentos">
        <Container>
          <SectionTitle>Quem estuda com a aprovAI aprova!</SectionTitle>
          <SectionSubtitle>
            Veja o que dizem nossos alunos aprovados
          </SectionSubtitle>
          <TestimonialsGrid>
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id}>
                <TestimonialPhoto src={testimonial.photo} alt={testimonial.name} />
                <TestimonialText>"{testimonial.text}"</TestimonialText>
                <TestimonialAuthor>{testimonial.name}</TestimonialAuthor>
                <TestimonialExam>Aprovado na {testimonial.exam}</TestimonialExam>
              </TestimonialCard>
            ))}
          </TestimonialsGrid>
        </Container>
      </Section>

      <CTASection>
        <Container>
          <CTATitle>Pronto para acelerar sua aprovação?</CTATitle>
          <CTAText>
            Junte-se a milhares de estudantes que já estão usando a aprovAI para conquistar a carteira da OAB
          </CTAText>
          <Button
            variant="secondary"
            size="large"
            onClick={() => navigate('/auth')}
          >
            Criar conta grátis agora
          </Button>
        </Container>
      </CTASection>

      <Footer />
    </PageWrapper>
  );
};

export default LandingPage;
