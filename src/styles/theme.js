const theme = {
  colors: {
    // Cores principais da identidade visual
    darkBlue: '#1a3a5c',      // Azul escuro - confiança e seriedade
    mediumBlue: '#2c5f8d',     // Azul médio para variações
    lightBlue: '#e8f1f8',      // Azul claro para backgrounds
    gold: '#d4af37',           // Dourado - conquista e aprovação
    lightGold: '#f5e6c3',      // Dourado claro para backgrounds
    white: '#ffffff',          // Clareza e foco
    offWhite: '#f9fafb',       // Cinza muito claro
    gray: '#6b7280',           // Cinza para textos secundários
    lightGray: '#e5e7eb',      // Cinza claro para bordas
    success: '#10b981',        // Verde para acertos
    error: '#ef4444',          // Vermelho para erros
    warning: '#f59e0b',        // Laranja para avisos
  },

  fonts: {
    primary: "'Montserrat', sans-serif",
  },

  fontSizes: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
  },

  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  spacing: {
    xs: '0.5rem',    // 8px
    sm: '1rem',      // 16px
    md: '1.5rem',    // 24px
    lg: '2rem',      // 32px
    xl: '3rem',      // 48px
    '2xl': '4rem',   // 64px
    '3xl': '6rem',   // 96px
  },

  borderRadius: {
    sm: '0.25rem',   // 4px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
    full: '9999px',  // Círculo completo
  },

  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },

  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '1280px',
  },
};

export default theme;
