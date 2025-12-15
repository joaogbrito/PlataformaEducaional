import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  max-width: ${props => {
    if (props.$maxWidth === 'sm') return '640px';
    if (props.$maxWidth === 'md') return '768px';
    if (props.$maxWidth === 'lg') return '1024px';
    if (props.$maxWidth === 'xl') return '1280px';
    if (props.$maxWidth === 'full') return '100%';
    return '1280px'; // default xl
  }};
  margin: 0 auto;
  padding: ${props => props.$padding || '0 1.5rem'};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: ${props => props.$padding || '0 1rem'};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: ${props => props.$padding || '0 0.75rem'};
  }
`;

export default Container;
