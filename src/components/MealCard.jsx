import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Card = styled(Link)`
  display: block;
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.card};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  text-decoration: none;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadow.lg};
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const ImageWrapper = styled.div`
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.muted};
`;

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
`;

const Body = styled.div`
  padding: 0.875rem;
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
`;

const Badge = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  padding: 0.2rem 0.6rem;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme, $area }) => ($area ? theme.colors.accentLight : theme.colors.muted)};
  color: ${({ theme, $area }) => ($area ? theme.colors.accentDark : theme.colors.textSecondary)};
`;

export default function MealCard({ meal }) {
  const { idMeal, strMeal, strMealThumb, strCategory, strArea } = meal;

  return (
    <Card to={`/meal/${idMeal}`}>
      <ImageWrapper>
        <Img
          src={strMealThumb}
          alt={strMeal}
          onError={(e) => {
            e.target.src = '/placeholder-meal.jpg';
          }}
        />
      </ImageWrapper>
      <Body>
        <Title>{strMeal}</Title>
        {(strCategory || strArea) && (
          <Meta>
            {strCategory && <Badge>{strCategory}</Badge>}
            {strArea && <Badge $area>{strArea}</Badge>}
          </Meta>
        )}
      </Body>
    </Card>
  );
}
