import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1rem;
  background: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  text-decoration: none;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadow.md};
  }

  &:hover img {
    transform: scale(1.08);
  }
`;

const ThumbWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.muted};
  flex-shrink: 0;
`;

const Thumb = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
`;

const Name = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.3;
`;

const Count = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export default function CategoryCard({ category }) {
  const { strCategory, strCategoryThumb, strCategoryDescription } = category;

  return (
    <Card to={`/category/${encodeURIComponent(strCategory)}`}>
      <ThumbWrapper>
        <Thumb
          src={strCategoryThumb}
          alt={strCategory}
          onError={(e) => {
            e.target.src = '/placeholder-meal.jpg';
          }}
        />
      </ThumbWrapper>
      <Name>{strCategory}</Name>
    </Card>
  );
}
