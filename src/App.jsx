import React, { useState, useEffect } from 'react';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import * as S from './styles/AppStyles'; // Importa todos os estilos como 'S'

// Componentes
import { Lore } from "./components/Lore";
import  Roadmap  from "./components/Roadmap"; // Certifique-se de que o export no arquivo é 'export const Roadmap' ou ajuste aqui
import { Inventory } from './components/Inventory';
import { ScavengeBox } from './components/ScavengeBox';
import { Modal } from './components/Modal';
import { Play, Github } from 'lucide-react';

export default function App() {
  const [inventory, setInventory] = useState([null, null, null, null, null, null]);
  const [status, setStatus] = useState("MARÉ ESTÁ BAIXA...");
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [commits, setCommits] = useState([]);

  useEffect(() => {
    fetch('https://api.github.com/repos/facebook/react/commits?per_page=3')
      .then(res => res.json())
      .then(data => setCommits(data))
      .catch(err => console.log(err));
  }, []);

  const handleRoll = () => {
    if(loading || inventory.every(s => s !== null)) return;
    setLoading(true);
    setTimeout(() => {
      const luck = Math.random() * 100;
      if (luck > 60) {
        const item = luck > 90 ? { type: 'META', label: '◈' } : { type: 'GOLD', label: '●' };
        const idx = inventory.findIndex(s => s === null);
        const newInv = [...inventory];
        newInv[idx] = item;
        setInventory(newInv);
        setStatus("ITEM RESGATADO!");
      } else { setStatus("APENAS CONCHAS QUEBRADAS."); }
      setLoading(false);
    }, 800);
  };

  return (
    <>
      <GlobalStyle />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <S.Layout>
        {/* HEADER */}
        <S.Header>
          <div style={{fontWeight: 900, fontSize: '1.2rem', fontStyle: 'italic'}}>
            STRAANDED<span style={{color: theme.colors.primary}}>SHORE</span>
          </div>
          <S.PlayButton onClick={() => setIsModalOpen(true)}>
            <Play size={14} fill="currentColor" /> Play Now
          </S.PlayButton>
        </S.Header>

        {/* SEÇÃO PRINCIPAL (HERO) */}
        <S.HeroSection>
          {/* COLUNA DA ESQUERDA: Título e Logs */}
          <div>
            <h1 style={{fontSize: '5.5rem', lineHeight: 0.85, margin: 0, fontWeight: 900}}>
              A COSTA <br/>
              <span style={{color: theme.colors.primary, fontSize: '4.5rem'}}>NÃO PERDOA.</span>
            </h1>
            <p style={{color: theme.colors.textDim, marginTop: '30px', maxWidth: '400px', lineHeight: 1.6}}>
              Um RPG de sobrevivência hardcore em uma costa mística. Colete recursos e sobreviva à maré.
            </p>

            <S.GithubCard>
              <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', color: theme.colors.primary}}>
                <Github size={14} /> <span>LATEST_DEV_LOGS</span>
              </div>
              {commits.map((c, i) => (
                <S.CommitItem key={i}>
                  <div style={{color: '#94a3b8', fontSize: '0.65rem'}}>{new Date(c.commit.author.date).toLocaleDateString()}</div>
                  <div style={{color: '#e2e8f0', marginTop: '4px'}}>{c.commit.message.substring(0, 60)}...</div>
                </S.CommitItem>
              ))}
            </S.GithubCard>
          </div>
          
          {/* COLUNA DA DIREITA: Inventário e Mecânica */}
          <div style={{position: 'relative'}}>
            <Inventory items={inventory} />

            {!inventory.every(slot => slot !== null) ? (
              <ScavengeBox 
                onRoll={handleRoll} 
                loading={loading} 
                status={status} 
                disabled={false} 
              />
            ) : (
              <S.GithubCard style={{ border: `1px solid ${theme.colors.meta}`, background: 'rgba(0, 40, 40, 0.2)' }}>
                <div style={{ color: theme.colors.meta, fontWeight: 'bold', marginBottom: '10px', textAlign: 'center', fontSize: '1rem' }}>
                  Box INVENTÁRIO CHEIO!
                </div>
                <p style={{ fontSize: '0.8rem', marginBottom: '20px', textAlign: 'center', color: '#ccc' }}>
                  Você encontrou itens raros. Salve seu progresso para não perdê-los no próximo naufrágio.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input 
                    type="email" 
                    placeholder="DIGITE SEU E-MAIL DE NÁUFRAGO"
                    style={{ 
                      padding: '15px', 
                      background: '#000', 
                      border: `1px solid ${theme.colors.secondary}`, 
                      color: '#fff',
                      outline: 'none',
                      fontFamily: 'monospace'
                    }} 
                  />
                  <S.PlayButton style={{ width: '100%', justifyContent: 'center', padding: '15px' }}>
                    SALVAR PROGRESSO
                  </S.PlayButton>
                </div>
              </S.GithubCard>
            )}
          </div>
        </S.HeroSection>

        {/* --- NOVAS SEÇÕES DE CONTEÚDO --- */}
        <hr style={{ border: '0', borderTop: '1px solid #333', margin: '40px 0' }} />
        
        <Lore />
        
        <Roadmap />

        {/* RODAPÉ SIMPLES */}
        <footer style={{ textAlign: 'center', padding: '40px', color: theme.colors.textDim, fontSize: '0.8rem' }}>
          © 2026 STRAANDED SHORE - O SAL CORRÓI TUDO, EXCETO O OURO.
        </footer>

      </S.Layout>
    </>
  );
}