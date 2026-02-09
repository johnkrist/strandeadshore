import { createGlobalStyle } from "styled-components";
import { theme } from "./theme"; 

// O nome aqui PRECISA ser GlobalStyle com G maiúsculo
export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
  }

  body { 
    margin: 0; 
    padding: 0;
    background: radial-gradient(circle at top right, #1a2e26, #020806);
    background-attachment: fixed;
    color: ${theme.colors.text}; 
    font-family: 'Inter', sans-serif;
    min-height: 100vh;
  }
  
  /* ... resto do seu código de estilo ... */
`;