import styled, { keyframes } from 'styled-components';
import { MealGrid } from '../styles/shared';

const shimmer = keyframes`
  0% { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

const SkeletonBase = styled.div`
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.muted} 25%,
    ${({ theme }) => theme.colors.border} 50%,
    ${({ theme }) => theme.colors.muted} 75%
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
  border-radius: ${({ theme }) => theme.radius.sm};
`;

const SkeletonCard = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;

const SkeletonImage = styled(SkeletonBase)`
  aspect-ratio: 4 / 3;
  border-radius: 0;
`;

const SkeletonBody = styled.div`
  padding: 0.875rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SkeletonLine = styled(SkeletonBase)`
  height: ${({ $height }) => $height || '1rem'};
  width: ${({ $width }) => $width || '100%'};
`;

function SkeletonCardItem() {
  return (
    <SkeletonCard>
      <SkeletonImage />
      <SkeletonBody>
        <SkeletonLine $height="1.1rem" />
        <SkeletonLine $height="0.9rem" $width="65%" />
        <SkeletonLine $height="0.75rem" $width="40%" />
      </SkeletonBody>
    </SkeletonCard>
  );
}

export default function LoadingGrid({ count = 8 }) {
  return (
    <MealGrid>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCardItem key={i} />
      ))}
    </MealGrid>
  );
}
