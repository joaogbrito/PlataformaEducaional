import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Container from './Container';
import Button from './Button';
import { useAuth } from '../contexts/AuthContext';

const HeaderWrapper = styled.header`
  background-color: ${props => props.$transparent ? 'transparent' : props.theme.colors.white};
  box-shadow: ${props => props.$transparent ? 'none' : props.theme.shadows.sm};
  position: ${props => props.$fixed ? 'fixed' : 'sticky'};
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.3s ease;

  ${props => props.$transparent && `
    &.scrolled {
      background-color: ${props.theme.colors.white};
      box-shadow: ${props.theme.shadows.sm};
    }
  `}
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
`;

const Logo = styled(Link)`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.extrabold};
  color: ${props => props.theme.colors.darkBlue};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;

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

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: ${props => props.theme.colors.white};
    flex-direction: column;
    padding: 1.5rem;
    box-shadow: ${props => props.theme.shadows.lg};
    gap: 1rem;
  }
`;

const NavLink = styled(Link)`
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
  transition: color 0.3s ease;

  &:hover {
    color: ${props => props.theme.colors.gold};
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    gap: 0.5rem;
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: ${props => props.theme.colors.darkBlue};
  cursor: pointer;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    display: block;
  }
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: ${props => props.theme.colors.lightBlue};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.darkBlue};
  font-weight: ${props => props.theme.fontWeights.medium};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.colors.darkBlue};
    color: ${props => props.theme.colors.white};
  }
`;

const UserDropdown = styled.div`
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background-color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.lg};
  min-width: 200px;
  padding: 0.5rem 0;
  display: ${props => props.$isOpen ? 'block' : 'none'};
`;

const DropdownItem = styled(Link)`
  display: block;
  padding: 0.75rem 1rem;
  color: ${props => props.theme.colors.darkBlue};
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.theme.colors.lightBlue};
  }
`;

const Header = ({ variant = 'landing', transparent = false, fixed = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  if (variant === 'landing') {
    return (
      <HeaderWrapper $transparent={transparent} $fixed={fixed}>
        <Container>
          <Nav>
            <Logo to="/">
              <span>aprov</span><span>AI</span>
            </Logo>

            <NavLinks $isOpen={isMenuOpen}>
              <NavLink to="/#como-funciona">Como funciona</NavLink>
              <NavLink to="/#recursos">Recursos</NavLink>
              <NavLink to="/#depoimentos">Depoimentos</NavLink>
            </NavLinks>

            <NavActions>
              <Button variant="ghost" size="small" onClick={() => navigate('/auth')}>
                Entrar
              </Button>
              <Button variant="primary" size="small" onClick={() => navigate('/auth')}>
                Criar conta
              </Button>
              <MenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
                ☰
              </MenuButton>
            </NavActions>
          </Nav>
        </Container>
      </HeaderWrapper>
    );
  }

  // Header para área logada
  return (
    <HeaderWrapper>
      <Container>
        <Nav>
          <Logo to="/dashboard">
            <span>aprov</span><span>AI</span>
          </Logo>

          <NavLinks $isOpen={isMenuOpen}>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/estudo">Estudo</NavLink>
            <NavLink to="/simulados">Simulados</NavLink>
            <NavLink to="/relatorios">Relatórios</NavLink>
            <NavLink to="/videoaulas">Videoaulas</NavLink>
          </NavLinks>

          <NavActions>
            <UserMenu>
              <UserButton onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}>
                {profile?.name || 'Usuário'} ▾
              </UserButton>
              <UserDropdown $isOpen={isUserMenuOpen}>
                <DropdownItem to="/perfil">Meu Perfil</DropdownItem>
                <DropdownItem to="/perfil">Configurações</DropdownItem>
                <DropdownItem as="button" onClick={handleLogout} style={{ width: '100%', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer' }}>
                  Sair
                </DropdownItem>
              </UserDropdown>
            </UserMenu>
            <MenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
              ☰
            </MenuButton>
          </NavActions>
        </Nav>
      </Container>
    </HeaderWrapper>
  );
};

export default Header;
