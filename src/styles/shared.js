import styled from 'styled-components';
import { media } from './theme';

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;

  ${media.md} {
    padding: 0 1.5rem;
  }

  ${media.lg} {
    padding: 0 2rem;
  }
`;

export const Section = styled.section`
  padding: 3rem 0;
`;

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;

  ${media.md} {
    font-size: 2rem;
  }
`;

export const MealGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  ${media.sm} {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  ${media.md} {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  ${media.lg} {
    grid-template-columns: repeat(4, 1fr);
  }
`;
