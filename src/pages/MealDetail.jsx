import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { extractIngredients } from '../api/mealdb';
import MealCard from '../components/MealCard';
import { Container, MealGrid } from '../styles/shared';
import { media } from '../styles/theme';

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 1.5rem 0 0;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const HeroImage = styled.div`
  width: 100%;
  aspect-ratio: 16 / 7;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.muted};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const PageBody = styled.div`
  padding: 2rem 0 4rem;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  ${media.lg} {
    grid-template-columns: 300px 1fr;
    gap: 3rem;
  }
`;

const Sidebar = styled.aside`
  ${media.lg} {
    position: sticky;
    top: 80px;
    align-self: start;
  }
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
  line-height: 1.2;

  ${media.md} {
    font-size: 2.5rem;
  }
`;

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Badge = styled.span`
  padding: 0.3rem 0.875rem;
  border-radius: ${({ theme }) => theme.radius.full};
  font-size: 0.8rem;
  font-weight: 500;
  background: ${({ $accent, theme }) =>
    $accent ? theme.colors.accentLight : theme.colors.muted};
  color: ${({ $accent, theme }) =>
    $accent ? theme.colors.accentDark : theme.colors.textSecondary};
`;

const BoxTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

const IngredientList = styled.ul`
  list-style: none;
`;

const IngredientItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.625rem 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.muted};
  font-size: 0.9rem;

  &:last-child {
    border-bottom: none;
  }
`;

const IngredientName = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const Measure = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.8rem;
`;

const Steps = styled.ol`
  padding-left: 1.5rem;
`;

const Step = styled.li`
  margin-bottom: 1.25rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textSecondary};

  &::marker {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.heading};
  }
`;

const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1.5rem;
`;

const Tag = styled.span`
  padding: 0.2rem 0.7rem;
  border-radius: ${({ theme }) => theme.radius.full};
  font-size: 0.75rem;
  background: ${({ theme }) => theme.colors.muted};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const YouTubeCard = styled.a`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.875rem;
  background: ${({ theme }) => theme.colors.muted};
  border-radius: ${({ theme }) => theme.radius.md};
  margin-top: 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentLight};
  }

  img {
    width: 100px;
    border-radius: ${({ theme }) => theme.radius.sm};
    flex-shrink: 0;
  }

  span {
    font-size: 0.875rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.accent};
    display: flex;
    align-items: center;
    gap: 0.375rem;
  }
`;

const SimilarSection = styled.section`
  margin-top: 3rem;
`;

const SimilarTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

function parseInstructions(raw) {
  if (!raw) return [];
  return raw
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}|\bSTEP\s+\d+\b/i)
    .map((s) => s.replace(/^\d+\.\s*/, '').trim())
    .filter((s) => s.length > 20);
}

function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function MealDetail() {
  const { id } = useParams();

  // TODO: fetch meal by id
  const meal = null;
  const isLoading = false;
  const isError = false;

  // TODO: fetch similar meals by meal.strCategory, filter out current id, slice to 4
  const similarMeals = [];

  if (isLoading) {
    return (
      <Container>
        <div style={{ padding: '4rem 0', textAlign: 'center', color: '#859184' }}>
          Loading recipe...
        </div>
      </Container>
    );
  }

  if (isError || !meal) {
    return (
      <Container>
        <div style={{ padding: '4rem 0', textAlign: 'center' }}>
          <h2>Recipe not found</h2>
        </div>
      </Container>
    );
  }

  const ingredients = extractIngredients(meal);
  const steps = parseInstructions(meal.strInstructions);
  const videoId = extractYouTubeId(meal.strYoutube);
  const tags = meal.strTags ? meal.strTags.split(',').map((t) => t.trim()).filter(Boolean) : [];

  return (
    <>
      <HeroImage>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          onError={(e) => { e.target.src = '/placeholder-meal.jpg'; }}
        />
      </HeroImage>

      <Container>
        <BackLink to={-1}>
          <ArrowLeft size={14} /> Back
        </BackLink>

        <PageBody>
          <Layout>
            <Sidebar>
              <BoxTitle>Ingredients</BoxTitle>
              <IngredientList>
                {ingredients.map((ing, i) => (
                  <IngredientItem key={i}>
                    <IngredientName>{ing.name}</IngredientName>
                    {ing.measure && <Measure>{ing.measure}</Measure>}
                  </IngredientItem>
                ))}
              </IngredientList>
            </Sidebar>

            <div>
              <Title>{meal.strMeal}</Title>
              <MetaRow>
                {meal.strCategory && <Badge $accent>{meal.strCategory}</Badge>}
                {meal.strArea && <Badge>{meal.strArea} Cuisine</Badge>}
              </MetaRow>

              <BoxTitle>Instructions</BoxTitle>
              {steps.length > 0 ? (
                <Steps>
                  {steps.map((step, i) => (
                    <Step key={i}>{step}</Step>
                  ))}
                </Steps>
              ) : (
                <p style={{ color: '#859184', lineHeight: 1.7 }}>{meal.strInstructions}</p>
              )}

              {videoId && (
                <YouTubeCard
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/mqdefault.jpg`}
                    alt="Watch on YouTube"
                  />
                  <span>
                    <ExternalLink size={14} /> Watch on YouTube
                  </span>
                </YouTubeCard>
              )}

              {tags.length > 0 && (
                <TagsRow>
                  {tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </TagsRow>
              )}
            </div>
          </Layout>

          {similarMeals.length > 0 && (
            <SimilarSection>
              <SimilarTitle>More {meal.strCategory} Recipes</SimilarTitle>
              <MealGrid>
                {similarMeals.map((m) => (
                  <MealCard key={m.idMeal} meal={m} />
                ))}
              </MealGrid>
            </SimilarSection>
          )}
        </PageBody>
      </Container>
    </>
  );
}
