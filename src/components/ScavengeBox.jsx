import styled from 'styled-components';
import { theme } from '../styles/theme';

const Card = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${theme.colors.secondary};
  padding: 40px;
  text-align: center;
  backdrop-filter: blur(8px);
`;

const StatusText = styled.div`
  min-height: 20px;
  font-family: monospace;
  font-size: 0.8rem;
  color: ${theme.colors.primary};
  margin-bottom: 16px;
  font-weight: bold;
  letter-spacing: 2px;
`;

const Button = styled.button`
  width: 100%;
  background: ${theme.colors.primary};
  color: black;
  border: none;
  padding: 16px;
  font-weight: 900;
  text-transform: uppercase;
  cursor: pointer;
  &:disabled { opacity: 0.2; cursor: not-allowed; }
  &:hover:not(:disabled) { background: white; }
`;

export const ScavengeBox = ({ onRoll, loading, status, disabled }) => (
  <Card>
    <StatusText>{loading ? "SONDANDO A MARÉ..." : status}</StatusText>
    <Button onClick={onRoll} disabled={disabled || loading}>
      {disabled ? "MOCHILA CHEIA" : "VASCULHAR DESTROÇOS"}
    </Button>
  </Card>
);