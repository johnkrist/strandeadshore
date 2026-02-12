// src/components/Lore.jsx
import React from 'react';
import styled from 'styled-components';

const LoreSection = styled.section`
  padding: 60px 20px;
  max-width: 800px;
  margin: 0 auto;
  color: #e0e0e0;
  line-height: 1.8;
  text-align: center;
`;

const Title = styled.h2`
  font-family: 'Cinzel', serif; /* Se não tiver essa fonte, ele usa serif */
  color: #ffd700;
  font-size: 2.5rem;
  margin-bottom: 30px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

const IntroText = styled.p`
  font-style: italic;
  font-size: 1.25rem;
  color: #ffd700;
  margin-bottom: 40px;
  background: rgba(255, 215, 0, 0.05);
  padding: 25px;
  border-radius: 8px;
  border-left: 2px solid #ffd700;
  text-align: justify;
  line-height: 1.6;
`;

const Paragraph = styled.p`
  margin-bottom: 25px;
  font-size: 1.1rem;
  text-align: justify;
  color: #ccc;
`;

// Usando Exportação Nomeada para bater com o seu App.jsx
export const Lore = () => {
  return (
    <LoreSection>
      <Title>A Maldição do Sal e do Ouro</Title>
      
      <IntroText>
        "Minhas memórias são como o casco do navio que me trouxe: estilhaçadas. 
        Acordei com o gosto de sal na boca e o peso de um mundo que me quer morto. 
        À esquerda, montanhas que tocam o céu como dentes de pedra; à direita, 
        uma selva que respira e nos observa. Não somos os primeiros a chegar, 
        e certamente não seremos os últimos. Aqui, o tempo não é medido em anos, 
        mas em quantas marés sua espada consegue resistir antes de virar ferrugem."
      </IntroText>

      <Paragraph>
        Você acordou após o naufrágio em um lugar onde a própria natureza é sua inimiga. 
        Nesta costa mística, o ar carrega uma maldição invisível. O sal do mar corrói 
        o aço mais puro, apodrece a madeira de carvalho e consome a magia dos antigos.
      </Paragraph>

      <Paragraph>
        Tudo o que você constrói está destinado a virar pó. A única esperança de 
        permanência é o <strong>Ouro</strong> — a única substância que a maldição do sal 
        não consegue tocar. É com ele que você pagará sua sobrevivência e negociará 
        sua passagem com o misterioso barqueiro.
      </Paragraph>

      <Paragraph>
        Encontre aliados de confiança nesta jornada. Explore as ilhas, desbrave as 
        masmorras e tente descobrir o que realmente aconteceu com o seu navio... 
        antes que o mar leve o que restou de você.
      </Paragraph>
    </LoreSection>
  );
};