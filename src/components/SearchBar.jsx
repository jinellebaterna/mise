import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Search } from 'lucide-react';

const Form = styled.form`
  display: flex;
  align-items: center;
  background: white;
  border-radius: ${({ theme }) => theme.radius.full};
  border: 1.5px solid ${({ theme, $large }) => ($large ? 'transparent' : theme.colors.border)};
  box-shadow: ${({ $large, theme }) =>
    $large ? theme.shadow.md : theme.shadow.sm};
  overflow: hidden;
  width: ${({ $large }) => ($large ? '100%' : 'auto')};
  max-width: ${({ $large }) => ($large ? '560px' : '260px')};
  transition: box-shadow 0.2s;

  &:focus-within {
    box-shadow: ${({ theme }) => theme.shadow.md};
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const Input = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: ${({ $large }) => ($large ? '0.875rem 1.25rem' : '0.5rem 1rem')};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ $large }) => ($large ? '1rem' : '0.875rem')};
  color: ${({ theme }) => theme.colors.text};
  background: transparent;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Button = styled.button`
  padding: ${({ $large }) => ($large ? '0.875rem 1.25rem' : '0.5rem 0.875rem')};
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentDark};
  }
`;

export default function SearchBar({ large = false, defaultValue = '' }) {
  const [value, setValue] = useState(defaultValue);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const q = value.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <Form onSubmit={handleSubmit} $large={large}>
      <Input
        type="text"
        placeholder={large ? 'Search for any recipe...' : 'Search recipes...'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        $large={large}
        aria-label="Search recipes"
      />
      <Button type="submit" $large={large} aria-label="Submit search">
        <Search size={large ? 20 : 16} />
      </Button>
    </Form>
  );
}
