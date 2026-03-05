import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import MealCard from '../components/MealCard';
import CategoryCard from '../components/CategoryCard';
import LoadingGrid from '../components/LoadingGrid';
import SearchBar from '../components/SearchBar';
import { Container, Section, SectionTitle, MealGrid } from '../styles/shared';
import { media } from '../styles/theme';

const Hero = styled.section`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.accentDark} 0%, ${({ theme }) => theme.colors.accent} 100%);
  padding: 5rem 1rem;
  text-align: center;
  color: #FFFFFF;
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  line-height: 1.2;

  ${media.md} {
    font-size: 3.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 2rem;
`;

const HeroSearchWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const ViewAll = styled(Link)`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 500;

  &:hover {
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  ${media.sm} {
    grid-template-columns: repeat(4, 1fr);
  }

  ${media.md} {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }

  ${media.lg} {
    grid-template-columns: repeat(8, 1fr);
  }
`;

const AreaPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const AreaPill = styled.button`
  padding: 0.5rem 1.125rem;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.colors.card};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentLight};
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

export default function Home() {
  // TODO: fetch random meals (array of meal objects)
  const randomMeals = [];
  const randomLoading = false;

  // TODO: fetch categories
  const categories = [];
  const catsLoading = false;

  // TODO: fetch areas (filter out "Unknown")
  const areas = [];
  const areasLoading = false;

  const navigate = useNavigate();

  return (
    <>
      <Hero>
        <HeroTitle>Discover Your Next Favourite Meal</HeroTitle>
        <HeroSubtitle>Explore thousands of recipes from around the world</HeroSubtitle>
        <HeroSearchWrapper>
          <SearchBar large />
        </HeroSearchWrapper>
      </Hero>

      <Container>
        <Section>
          <SectionTitle>Today's Picks</SectionTitle>
          {randomLoading ? (
            <LoadingGrid count={4} />
          ) : (
            <MealGrid>
              {randomMeals.map((meal) => (
                <MealCard key={meal.idMeal} meal={meal} />
              ))}
            </MealGrid>
          )}
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle style={{ marginBottom: 0 }}>Explore Categories</SectionTitle>
            <ViewAll to="/categories">View all</ViewAll>
          </SectionHeader>
          {catsLoading ? (
            <LoadingGrid count={8} />
          ) : (
            <CategoryGrid>
              {categories.slice(0, 8).map((cat) => (
                <CategoryCard key={cat.idCategory} category={cat} />
              ))}
            </CategoryGrid>
          )}
        </Section>

        <Section>
          <SectionTitle>Around the World</SectionTitle>
          {areasLoading ? (
            <p style={{ color: '#A09A94' }}>Loading cuisines...</p>
          ) : (
            <AreaPills>
              {areas.map((area) => (
                <AreaPill
                  key={area.strArea}
                  onClick={() =>
                    navigate(`/search?area=${encodeURIComponent(area.strArea)}`)
                  }
                >
                  {area.strArea}
                </AreaPill>
              ))}
            </AreaPills>
          )}
        </Section>
      </Container>
    </>
  );
}
