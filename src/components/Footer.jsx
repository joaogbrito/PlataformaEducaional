import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Container from './Container';

const FooterWrapper = styled.footer`
  background-color: ${props => props.theme.colors.darkBlue};
  color: ${props => props.theme.colors.white};
  padding: 3rem 0 1.5rem;
  margin-top: auto;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FooterTitle = styled.h4`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.gold};
  margin: 0;
`;

const FooterLink = styled(Link)`
  color: ${props => props.theme.colors.white};
  font-size: ${props => props.theme.fontSizes.sm};
  opacity: 0.9;
  transition: all 0.3s ease;

  &:hover {
    opacity: 1;
    color: ${props => props.theme.colors.gold};
  }
`;

const FooterText = styled.p`
  color: ${props => props.theme.colors.white};
  font-size: ${props => props.theme.fontSizes.sm};
  opacity: 0.9;
  margin: 0;
  line-height: 1.6;
`;

const Logo = styled.div`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  margin-bottom: 0.5rem;

  span:first-child {
    color: ${props => props.theme.colors.white};
  }

  span:last-child {
    color: ${props => props.theme.colors.gold};
  }
`;

const FooterBottom = styled.div`
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
`;

const Copyright = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  opacity: 0.8;
  margin: 0;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.white};
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.colors.gold};
    transform: translateY(-2px);
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <Container>
        <FooterContent>
          <FooterSection>
            <Logo>
              <span>aprov</span><span>AI</span>
            </Logo>
            <FooterText>
              Sua jornada inteligente rumo à aprovação na OAB. Estude com foco,
              pratique com qualidade e alcance seus objetivos.
            </FooterText>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">f</SocialLink>
              <SocialLink href="#" aria-label="Instagram">📷</SocialLink>
              <SocialLink href="#" aria-label="LinkedIn">in</SocialLink>
              <SocialLink href="#" aria-label="YouTube">▶</SocialLink>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Recursos</FooterTitle>
            <FooterLink to="/estudo">Trilhas de Estudo</FooterLink>
            <FooterLink to="/simulados">Simulados</FooterLink>
            <FooterLink to="/videoaulas">Videoaulas</FooterLink>
            <FooterLink to="/relatorios">Relatórios</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Sobre</FooterTitle>
            <FooterLink to="/sobre">Sobre a aprovAI</FooterLink>
            <FooterLink to="/blog">Blog</FooterLink>
            <FooterLink to="/contato">Contato</FooterLink>
            <FooterLink to="/faq">Perguntas Frequentes</FooterLink>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Legal</FooterTitle>
            <FooterLink to="/termos">Termos de Uso</FooterLink>
            <FooterLink to="/privacidade">Política de Privacidade</FooterLink>
            <FooterLink to="/cookies">Política de Cookies</FooterLink>
          </FooterSection>
        </FooterContent>

        <FooterBottom>
          <Copyright>
            © {new Date().getFullYear()} aprovAI. Todos os direitos reservados.
          </Copyright>
        </FooterBottom>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
