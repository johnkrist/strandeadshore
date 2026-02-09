import styled, { keyframes } from 'styled-components'; // Adicione o keyframes aqui
import { theme } from '../styles/theme';

const shine = keyframes`
  0% { filter: brightness(1); transform: scale(1); }
  50% { filter: brightness(1.3); transform: scale(1.05); }
  100% { filter: brightness(1); transform: scale(1); }
`;

const Grid = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 24px;
`;

const Slot = styled.div`
  width: 52px;
  height: 52px;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid ${props => props.$hasItem ? theme.colors.primary : theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: all 0.3s ease;
`;

const ItemIcon = styled.span`
  color: ${props => props.type === 'META' ? theme.colors.meta : theme.colors.gold};
  text-shadow: 0 0 10px currentColor;
  animation: ${shine} 2s infinite ease-in-out; 
`;

export const Inventory = ({ items }) => (
  <Grid>
    {items.map((item, i) => (
      <Slot key={i} $hasItem={!!item}>
        {item && <ItemIcon type={item.type}>{item.label}</ItemIcon>}
      </Slot>
    ))}
  </Grid>
);