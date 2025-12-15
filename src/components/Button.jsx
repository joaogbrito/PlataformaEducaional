import styled from 'styled-components';

const StyledButton = styled.button`
  padding: ${props => {
    if (props.$size === 'small') return '0.5rem 1rem';
    if (props.$size === 'large') return '1rem 2rem';
    return '0.75rem 1.5rem';
  }};

  font-size: ${props => {
    if (props.$size === 'small') return props.theme.fontSizes.sm;
    if (props.$size === 'large') return props.theme.fontSizes.lg;
    return props.theme.fontSizes.base;
  }};

  font-weight: ${props => props.theme.fontWeights.semibold};
  border-radius: ${props => props.theme.borderRadius.md};
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  background-color: ${props => {
    if (props.$variant === 'primary') return props.theme.colors.darkBlue;
    if (props.$variant === 'secondary') return props.theme.colors.gold;
    if (props.$variant === 'outline') return 'transparent';
    if (props.$variant === 'ghost') return 'transparent';
    return props.theme.colors.darkBlue;
  }};

  color: ${props => {
    if (props.$variant === 'outline') return props.theme.colors.darkBlue;
    if (props.$variant === 'ghost') return props.theme.colors.darkBlue;
    return props.theme.colors.white;
  }};

  border: ${props => {
    if (props.$variant === 'outline') return `2px solid ${props.theme.colors.darkBlue}`;
    return 'none';
  }};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};

    background-color: ${props => {
      if (props.$variant === 'primary') return props.theme.colors.mediumBlue;
      if (props.$variant === 'secondary') return '#c29d2f';
      if (props.$variant === 'outline') return props.theme.colors.darkBlue;
      if (props.$variant === 'ghost') return props.theme.colors.lightBlue;
      return props.theme.colors.mediumBlue;
    }};

    color: ${props => {
      if (props.$variant === 'outline') return props.theme.colors.white;
      if (props.$variant === 'ghost') return props.theme.colors.darkBlue;
      return props.theme.colors.white;
    }};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    width: ${props => props.$fullWidth ? '100%' : 'auto'};
  }
`;

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  ...props
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
