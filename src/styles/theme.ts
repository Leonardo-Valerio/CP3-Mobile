export default {
  colors: {
    primary: '#2C6E97',      // Azul principal, extraído da logo
    secondary: '#5AB6A4',    // Verde secundário, extraído da logo
    background: '#FFFFFF',  // Fundo principal branco para um look mais limpo
    text: '#333333',        // Texto principal (cinza escuro para melhor leitura)
    error: '#DC3545',       // Cor para mensagens de erro (mantida)
    success: '#28A745',     // Cor para mensagens de sucesso (mantida)
    warning: '#FFC107',     // Cor para alertas/avisos (mantida)
    white: '#FFFFFF',       // Branco
    border: '#DEE2E6',      // Cor para bordas (pode ser ajustada depois se necessário)
    lightGray: '#F4F4F4',   // Cinza claro para fundos de input ou seções
  },
  typography: {
    // Para usar 'Montserrat', você precisará adicionar a fonte ao seu projeto.
    // Por enquanto, a estrutura de tamanhos e pesos está ótima.
    fontFamily: 'System', // Substitua por 'Montserrat-Regular' após instalar a fonte
    title: {
      fontSize: 24,
      fontWeight: 'bold', // Em fontes customizadas, seria 'Montserrat-Bold'
    },
    subtitle: {
      fontSize: 18,
      fontWeight: '600',  // Em fontes customizadas, seria 'Montserrat-SemiBold'
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal', // Em fontes customizadas, seria 'Montserrat-Regular'
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal',
    },
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
    xlarge: 32,
  },
};