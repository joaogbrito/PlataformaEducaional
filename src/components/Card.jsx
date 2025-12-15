import styled from 'styled-components';

const StyledCard = styled.div`
  background-color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.$padding || props.theme.spacing.md};
  box-shadow: ${props => props.theme.shadows.md};
  transition: all 0.3s ease;

  ${props => props.$hoverable && `
    cursor: pointer;
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${props.theme.shadows.lg};
    }
  `}

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    padding: ${props => props.theme.spacing.sm};
  }
`;

const CardHeader = styled.div`
  margin-bottom: ${props => props.theme.spacing.sm};
  padding-bottom: ${props => props.theme.spacing.sm};
  border-bottom: ${props => props.$noBorder ? 'none' : `1px solid ${props.theme.colors.lightGray}`};
`;

const CardTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.darkBlue};
  margin: 0;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const CardSubtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.gray};
  margin: 0.25rem 0 0 0;
`;

const CardBody = styled.div`
  color: ${props => props.theme.colors.darkBlue};
`;

const CardFooter = styled.div`
  margin-top: ${props => props.theme.spacing.sm};
  padding-top: ${props => props.theme.spacing.sm};
  border-top: ${props => props.$noBorder ? 'none' : `1px solid ${props.theme.colors.lightGray}`};
`;

const Card = ({ children, hoverable, padding, ...props }) => {
  return (
    <StyledCard $hoverable={hoverable} $padding={padding} {...props}>
      {children}
    </StyledCard>
  );
};

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
