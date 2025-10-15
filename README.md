# Vitalis - Sistema de Agendamento de Consultas (CP2-Mobile)

[![React Native](https://img.shields.io/badge/React%20Native-0.76.7-blue.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-blue.svg)](https://www.typescriptlang.org/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2050-000020.svg)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Vitalis é um aplicativo mobile para agendamento de consultas médicas, customizado como parte do **Checkpoint 3** de Mobile Development. O projeto foca na criação de uma identidade visual autoral, na melhoria da experiência do usuário e na aplicação de boas práticas de desenvolvimento com o auxílio de IA.

## 🚀 Sobre o Projeto

Este aplicativo permite que pacientes encontrem médicos, selecionem datas e horários em um calendário funcional e agendem suas consultas de forma simples e intuitiva. A aplicação foi reestilizada para ter uma identidade visual única, com foco em usabilidade e feedbacks claros para o usuário.

![Logo do Vitalis](assets/Logo.jpg) 
*(Nota: Este caminho funciona se a imagem estiver na pasta `assets` do seu repositório no GitHub.)*

---

## ✨ Principais Customizações (Checkpoint 3)

Esta seção detalha as implementações realizadas para atender aos requisitos da entrega.

### 1. 🎨 Identidade Visual Autoral
Foi criada uma identidade visual completa para o aplicativo, nomeado **Vitalis**, para transmitir profissionalismo, saúde e bem-estar.

- **Nome:** Vitalis
- **Logotipo:** Cruz médica estilizada com uma folha, simbolizando a união entre saúde e cuidado.
- **Paleta de Cores:**
  - `Azul Principal (#2C6E97)`: Transmite confiança e seriedade.
  - `Verde Secundário (#5AB6A4)`: Remete à saúde, natureza e renovação.
  - `Cores Neutras`: Brancos e cinzas claros para uma interface limpa e legível.
- **Tipografia:** Foi utilizada uma família de fontes legível e moderna para garantir uma boa experiência de leitura.

### 2. 📲 Melhoria na Experiência de Autenticação (Login/Cadastro)
As telas de Login e Cadastro foram aprimoradas com feedbacks visuais claros e validações robustas para melhorar a experiência e a segurança do usuário.

- **Feedbacks Visuais:** Implementação de indicadores de `loading` durante a requisição, mensagens de `sucesso` após a conclusão e alertas de `erro` claros e específicos.
- **Validações Client-Side:** Adição de verificações para campos vazios, formato de e-mail e comprimento mínimo de senha, evitando requisições desnecessárias.

### 3. 📅 Calendário Funcional e Integrado
O campo de texto para seleção de data na tela de agendamento foi substituído por um componente de calendário interativo.

- **Biblioteca:** `react-native-calendars`.
- **Funcionalidades:** Seleção de data intuitiva, marcação do dia selecionado e tradução para o português (pt-BR).

### 4. 🤖 Boas Práticas no Uso de IA
A Inteligência Artificial (Gemini) foi utilizada como ferramenta de auxílio em diversas etapas do desenvolvimento:

- **Code Generation & Refactoring:** Geração de código para novos componentes e refatoração de funções para incluir validações e feedbacks.
- **Debugging Acelerado:** Análise e solução de erros de ambiente (`tsconfig.json`, dependências NPM/Yarn), erros de compilação (JSX, paths de arquivos).
- **Design & Assets:** Sugestão de paletas de cores e auxílio na conceitualização da identidade visual.
- **Documentação:** Geração deste `README.md` com base nas funcionalidades implementadas.

### 5. 🛠️ Arquitetura e Código
- **Consistência Visual:** Todas as cores e fontes da nova identidade visual foram centralizadas no arquivo `src/styles/theme.ts`, garantindo que toda a aplicação siga o mesmo padrão.
- **Tipagem:** O código TypeScript foi mantido e aprimorado, garantindo a correta tipagem dos componentes e funções.

---

## 🛠️ Tecnologias Utilizadas

- **Core:** React Native, TypeScript, Expo
- **Interface e Navegação:** Styled Components, React Navigation, React Native Elements
- **Armazenamento:** AsyncStorage
- **Ferramentas de Desenvolvimento:** NPM, Expo CLI

---

## ⚙️ Instalação e Execução

**Pré-requisitos:**
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [NPM](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/go) (aplicativo para celular)

**Passos:**
1. Clone o repositório:
```bash
git clone [https://github.com/seu-usuario/CP2-Mobile.git](https://github.com/seu-usuario/CP2-Mobile.git)
cd CP2-Mobile
```

2. Instale as dependências (use NPM, pois o ambiente foi configurado para ele):
```bash
npm install
```

3. Inicie o projeto:
```bash
npx expo start --clear
```

4. No menu que aparecer no terminal:
- Pressione **`w`** para abrir a versão web (ideal para tirar prints).
- Baixe o app **Expo Go** no seu celular e escaneie o QR Code para rodar no dispositivo.

---

## 📂 Estrutura do Projeto

```
CP2-Mobile/
├── assets/
├── src/
│   ├── components/
│   ├── config/
│   ├── contexts/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── styles/
│   └── types/
├── App.tsx
├── app.json
├── package.json
└── tsconfig.json
```

---

## 👨‍💻 Participantes

Breno Silva - RM97864
Enrico Marquez - RM99325
Gustavo Dias - RM550820
Joel Barros - RM550378
Leonardo moreira - RM550988

## 🙏 Agradecimentos

- **Professor Hete Caetano** - Pela orientação e pelo projeto base.