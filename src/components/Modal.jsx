import React from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Anchor } from 'lucide-react';
import { theme } from '../styles/theme';

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Content = styled(motion.div)`
  background: #050c0a;
  border: 1px solid ${theme.colors.primary};
  padding: 40px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  color: ${theme.colors.textDim};
  cursor: pointer;
  &:hover { color: white; }
`;

export const Modal = ({ isOpen, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <Overlay
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <Content
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          <CloseButton onClick={onClose}><X size={20}/></CloseButton>
          <Anchor size={48} color={theme.colors.primary} style={{marginBottom: '20px'}} />
          <h2 style={{textTransform: 'uppercase', margin: '0 0 10px 0'}}>Alpha Bloqueado</h2>
          <p style={{color: theme.colors.textDim, fontSize: '0.9rem', lineHeight: '1.6'}}>
            A costa de <strong>StraandedShore</strong> ainda está sendo mapeada. 
            Registrados receberão o acesso via corvo (e-mail) em breve.
          </p>
        </Content>
      </Overlay>
    )}
  </AnimatePresence>
);