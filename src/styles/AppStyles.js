import styled from 'styled-components';
import { theme } from './theme';

export const Layout = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 0;
  border-bottom: 1px solid rgba(16, 185, 129, 0.1);
`;

export const HeroSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  margin-top: 80px;
  align-items: start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    margin-top: 40px;
    text-align: center;
  }
`;

export const GithubCard = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid ${theme.colors.secondary};
  padding: 20px;
  margin-top: 30px;
  font-family: monospace;
  font-size: 0.75rem;
  text-align: left;
`;

export const CommitItem = styled.div`
  border-left: 2px solid ${theme.colors.primary};
  padding-left: 12px;
  margin-bottom: 12px;
  opacity: 0.7;
`;

export const PlayButton = styled.button`
  background: ${theme.colors.primary};
  color: black;
  border: none;
  padding: 10px 24px;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  text-transform: uppercase;
  font-size: 0.7rem;
  transition: all 0.2s;
  &:hover { transform: translateY(-2px); background: white; }
`;