import { useParams } from 'react-router-dom';
import MealCard from '../components/MealCard';
import LoadingGrid from '../components/LoadingGrid';
import { Container, Section, SectionTitle, MealGrid } from '../styles/shared';

export default function CategoryMeals() {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name);

  // TODO: fetch meals by category (decodedName)
  const meals = [];
  const isLoading = false;
  const isError = false;

  return (
    <Container>
      <Section>
        <SectionTitle>{decodedName}</SectionTitle>
        {isLoading && <LoadingGrid count={8} />}
        {isError && <p>Failed to load meals. Please try again.</p>}
        {!isLoading && !isError && meals.length > 0 && (
          <MealGrid>
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </MealGrid>
        )}
        {!isLoading && !isError && meals.length === 0 && (
          <p>No meals found in this category.</p>
        )}
      </Section>
    </Container>
  );
}
