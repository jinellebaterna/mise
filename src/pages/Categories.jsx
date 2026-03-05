import styled from 'styled-components';
import CategoryCard from '../components/CategoryCard';
import { Container, Section, SectionTitle } from '../styles/shared';
import { media } from '../styles/theme';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  ${media.sm} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${media.md} {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }

  ${media.lg} {
    grid-template-columns: repeat(5, 1fr);
  }
`;

const SkeletonCard = styled.div`
  height: 160px;
  background: ${({ theme }) => theme.colors.muted};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export default function Categories() {
  // TODO: fetch all categories
  const categories = [];
  const isLoading = false;

  return (
    <Container>
      <Section>
        <SectionTitle>All Categories</SectionTitle>
        {isLoading ? (
          <Grid>
            {Array.from({ length: 14 }, (_, i) => <SkeletonCard key={i} />)}
          </Grid>
        ) : (
          <Grid>
            {categories.map((cat) => (
              <CategoryCard key={cat.idCategory} category={cat} />
            ))}
          </Grid>
        )}
      </Section>
    </Container>
  );
}
