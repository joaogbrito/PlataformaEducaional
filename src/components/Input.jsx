import styled from 'styled-components';

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

const Label = styled.label`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.medium};
  color: ${props => props.theme.colors.darkBlue};
`;

const StyledInput = styled.input`
  padding: 0.75rem 1rem;
  font-size: ${props => props.theme.fontSizes.base};
  border: 2px solid ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.lightGray};
  border-radius: ${props => props.theme.borderRadius.md};
  background-color: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.darkBlue};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.darkBlue};
    box-shadow: 0 0 0 3px ${props => props.$hasError ?
      `${props.theme.colors.error}22` :
      `${props.theme.colors.darkBlue}22`};
  }

  &::placeholder {
    color: ${props => props.theme.colors.gray};
  }

  &:disabled {
    background-color: ${props => props.theme.colors.offWhite};
    cursor: not-allowed;
  }
`;

const StyledTextarea = styled.textarea`
  padding: 0.75rem 1rem;
  font-size: ${props => props.theme.fontSizes.base};
  border: 2px solid ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.lightGray};
  border-radius: ${props => props.theme.borderRadius.md};
  background-color: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.darkBlue};
  transition: all 0.3s ease;
  font-family: inherit;
  resize: vertical;
  min-height: 100px;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.darkBlue};
    box-shadow: 0 0 0 3px ${props => props.$hasError ?
      `${props.theme.colors.error}22` :
      `${props.theme.colors.darkBlue}22`};
  }

  &::placeholder {
    color: ${props => props.theme.colors.gray};
  }

  &:disabled {
    background-color: ${props => props.theme.colors.offWhite};
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.span`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.error};
  font-weight: ${props => props.theme.fontWeights.medium};
`;

const HintText = styled.span`
  font-size: ${props => props.theme.fontSizes.xs};
  color: ${props => props.theme.colors.gray};
`;

const Input = ({
  label,
  error,
  hint,
  type = 'text',
  multiline = false,
  ...props
}) => {
  const InputComponent = multiline ? StyledTextarea : StyledInput;

  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <InputComponent
        type={!multiline ? type : undefined}
        $hasError={!!error}
        {...props}
      />
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {hint && !error && <HintText>{hint}</HintText>}
    </InputWrapper>
  );
};

export default Input;
