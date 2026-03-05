import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Shuffle, Grid3X3 } from 'lucide-react';
import { getRandomMeal } from '../../api/mealdb';
import { media } from '../../styles/theme';

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Inner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${media.md} {
    padding: 0 1.5rem;
  }

  ${media.lg} {
    padding: 0 2rem;
  }
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  white-space: nowrap;
  text-decoration: none;
  flex-shrink: 0;

  span {
    font-weight: 300;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1rem;
    margin-left: 0.15rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0.75rem;
  border-radius: ${({ theme }) => theme.radius.full};
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: background 0.15s, color 0.15s;
  white-space: nowrap;

  &:hover {
    background: ${({ theme }) => theme.colors.muted};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const DiceButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.colors.accentLight};
  color: ${({ theme }) => theme.colors.accentDark};
  transition: background 0.15s, transform 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    transform: rotate(20deg);
  }
`;

export default function Header() {
  const navigate = useNavigate();

  async function handleRandom() {
    try {
      const data = await getRandomMeal();
      if (data.meals?.[0]) {
        navigate(`/meal/${data.meals[0].idMeal}`);
      }
    } catch {
      // silently ignore
    }
  }

  return (
    <HeaderWrapper>
      <Inner>
        <Logo to="/">
          mise<span>en place</span>
        </Logo>
        <Nav>
          <NavLink to="/categories">
            <Grid3X3 size={15} />
            Categories
          </NavLink>
          <DiceButton onClick={handleRandom} title="Random meal">
            <Shuffle size={16} />
          </DiceButton>
        </Nav>
      </Inner>
    </HeaderWrapper>
  );
}
