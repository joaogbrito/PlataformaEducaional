import styled from 'styled-components';

const ProgressContainer = styled.div`
  width: 100%;
  background-color: ${props => props.theme.colors.lightGray};
  border-radius: ${props => props.theme.borderRadius.full};
  overflow: hidden;
  height: ${props => props.$height || '8px'};
`;

const ProgressFill = styled.div`
  height: 100%;
  width: ${props => props.$percentage}%;
  background: linear-gradient(
    90deg,
    ${props => props.theme.colors.darkBlue} 0%,
    ${props => props.theme.colors.mediumBlue} 50%,
    ${props => props.theme.colors.gold} 100%
  );
  border-radius: ${props => props.theme.borderRadius.full};
  transition: width 0.5s ease;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`;

const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.medium};
  color: ${props => props.theme.colors.darkBlue};
`;

const ProgressWrapper = styled.div`
  width: 100%;
`;

const ProgressBar = ({ percentage, label, showPercentage = true, height }) => {
  const safePercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <ProgressWrapper>
      {(label || showPercentage) && (
        <ProgressLabel>
          {label && <span>{label}</span>}
          {showPercentage && <span>{safePercentage}%</span>}
        </ProgressLabel>
      )}
      <ProgressContainer $height={height}>
        <ProgressFill $percentage={safePercentage} />
      </ProgressContainer>
    </ProgressWrapper>
  );
};

export default ProgressBar;
