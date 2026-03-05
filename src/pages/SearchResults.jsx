import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import MealCard from '../components/MealCard';
import LoadingGrid from '../components/LoadingGrid';
import { Container, Section, SectionTitle, MealGrid } from '../styles/shared';

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const EmptyTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
`;

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const area = searchParams.get('area') || '';
  const category = searchParams.get('category') || '';

  // TODO: fetch meals based on query/area/category params
  // - if query: search by name
  // - if area: filter by area
  // - if category: filter by category
  const meals = [];
  const isLoading = false;
  const isError = false;

  let title = 'Search Results';
  if (query) title = `Results for "${query}"`;
  else if (area) title = `${area} Cuisine`;
  else if (category) title = `${category} Recipes`;

  return (
    <Container>
      <Section>
        <SectionTitle>{title}</SectionTitle>

        {isLoading && <LoadingGrid count={8} />}

        {isError && (
          <EmptyState>
            <EmptyTitle>Something went wrong</EmptyTitle>
            <p>Please try again.</p>
          </EmptyState>
        )}

        {!isLoading && !isError && meals.length === 0 && (query || area || category) && (
          <EmptyState>
            <EmptyIcon>🍽️</EmptyIcon>
            <EmptyTitle>No recipes found</EmptyTitle>
            <p>Try a different search term.</p>
          </EmptyState>
        )}

        {!isLoading && !isError && meals.length > 0 && (
          <MealGrid>
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </MealGrid>
        )}

        {!query && !area && !category && (
          <EmptyState>
            <EmptyTitle>Enter a search term to find recipes</EmptyTitle>
          </EmptyState>
        )}
      </Section>
    </Container>
  );
}
