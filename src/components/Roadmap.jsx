// src/components/Landing/Roadmap.jsx
import React from 'react';
import styled from 'styled-components';

const RoadmapContainer = styled.section`
  padding: 60px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  margin: 40px auto;
  max-width: 900px;
`;

const PhaseCard = styled.div`
  background: rgba(34, 34, 34, 0.8);
  border: 1px solid #444;
  margin-bottom: 20px;
  padding: 20px;
  border-left: 5px solid ${props => props.$active ? '#ffd700' : '#555'};
  transition: transform 0.3s ease;

  &:hover {
    transform: translateX(10px);
    border-color: #ffd700;
  }
`;

const PhaseHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

const PhaseTitle = styled.h3`
  font-family: 'Cinzel', serif;
  color: ${props => props.$active ? '#ffd700' : '#ddd'};
  margin: 0;
`;

const StatusBadge = styled.span`
  font-size: 0.8rem;
  padding: 4px 8px;
  background: ${props => props.$active ? '#ffd700' : '#444'};
  color: #000;
  font-weight: bold;
  border-radius: 4px;
`;

const Roadmap = () => {
  const phases = [
    {
      id: '01',
      title: 'A Maré Alta',
      status: 'EM DESENVOLVIMENTO',
      active: true,
      desc: 'Sistema base de combate, viagem entre ilhas (Barqueiro), masmorras iniciais e economia de moedas (Metacoins).'
    },
    {
      id: '02',
      title: 'Ofícios de Sobrevivência',
      status: 'PLANEJADO',
      active: false,
      desc: 'Introdução de profissões como Corte de Lenha e Mineração para coleta de recursos brutos.'
    },
    {
      id: '03',
      title: 'Domínio das Ilhas',
      status: 'PLANEJADO',
      active: false,
      desc: 'Sistema de Guildas, chats globais e áreas de descanso (Safe Zones) para socialização e trocas.'
    },
    {
      id: '04',
      title: 'O Horizonte Profundo',
      status: 'MISTÉRIO',
      active: false,
      desc: 'Bosses de mundo, portais para dimensões corrompidas e a revelação do segredo do Naufrágio.'
    }
  ];

  return (
    <RoadmapContainer>
      <h2 style={{ textAlign: 'center', color: '#ffd700', marginBottom: '40px', fontFamily: 'Cinzel' }}>
        Diretrizes da Jornada (Roadmap)
      </h2>
      {phases.map(phase => (
        <PhaseCard key={phase.id} $active={phase.active}>
          <PhaseHeader>
            <PhaseTitle $active={phase.active}>{phase.id} - {phase.title}</PhaseTitle>
            <StatusBadge $active={phase.active}>{phase.status}</StatusBadge>
          </PhaseHeader>
          <p style={{ color: '#bbb', margin: 0 }}>{phase.desc}</p>
        </PhaseCard>
      ))}
    </RoadmapContainer>
  );
};

export default Roadmap;