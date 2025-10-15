// --- IMPORTAÇÕES --- //
import React, { useState } from 'react';
import styled from 'styled-components/native';
import { Input, Button, Text } from 'react-native-elements';
import { useAuth } from '../contexts/AuthContext';
import theme from '../styles/theme';
import { ViewStyle, Image } from 'react-native'; // Adicionado Image
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

// --- TIPAGENS --- //
type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

// --- COMPONENTE PRINCIPAL --- //
const LoginScreen: React.FC = () => {
  const { signIn } = useAuth();
  const navigation = useNavigation<LoginScreenProps['navigation']>();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(''); // NOVO ESTADO: para feedback de sucesso

  // --- FUNÇÕES DE LÓGICA --- //
  const handleLogin = async () => {
    setError('');
    setSuccess('');

    // --- MELHORIA 1: VALIDAÇÃO --- //
    // Verifica se os campos estão vazios antes de continuar
    if (!email || !password) {
      setError('Por favor, preencha o email e a senha.');
      return; // Interrompe a função aqui se a validação falhar
    }

    try {
      setLoading(true);
      
      await signIn({ email, password });

      // --- MELHORIA 2: FEEDBACK DE SUCESSO --- //
      // Se o 'signIn' não deu erro, mostramos uma mensagem de sucesso
      setSuccess('Login realizado com sucesso! Redirecionando...');
      // O AuthContext cuidará do redirecionamento automático
      
    } catch (err) {
      setError('Email ou senha inválidos');
    } finally {
      setLoading(false);
    }
  };

  // --- RENDERIZAÇÃO DO COMPONENTE (JSX) --- //
  return (
    <Container>
      {/* --- MELHORIA 3: AJUSTE DE UI (LOGO) --- */}
      <Logo source={require('../assets/Logo.jpg')} />

      {/* --- MELHORIA 3: AJUSTE DE UI (TÍTULO) --- */}
      <Title>Vitalis</Title>
      
      <Input
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        containerStyle={styles.input}
      />

      <Input
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        containerStyle={styles.input}
      />

      {/* Exibe o texto de erro OU o texto de sucesso */}
      {error ? <ErrorText>{error}</ErrorText> : null}
      {success ? <SuccessText>{success}</SuccessText> : null}

      <Button
        title="Entrar"
        onPress={handleLogin}
        loading={loading}
        disabled={loading} // Desabilita o botão durante o loading
        containerStyle={styles.button as ViewStyle}
        buttonStyle={styles.buttonStyle}
      />

      <Button
        title="Cadastrar Novo Paciente"
        onPress={() => navigation.navigate('Register')}
        type="outline" // Mudei o estilo para diferenciar do botão principal
        containerStyle={styles.registerButton as ViewStyle}
        buttonStyle={styles.registerButtonStyle}
        titleStyle={styles.registerButtonTitle}
      />

      {/* A seção de credenciais de exemplo pode ser mantida para testes */}
      <Text style={styles.hint}>
        Use as credenciais de exemplo:
      </Text>
      <Text style={styles.credentials}>
        Admin: admin@example.com / 123456{'\n'}
        Médicos: joao@example.com, maria@example.com, pedro@example.com / 123456
      </Text>
    </Container>
  );
};

// --- ESTILOS --- //
const styles = {
  // ... (outros estilos mantidos)
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
    width: '100%',
  },
  buttonStyle: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
  },
  registerButton: {
    marginTop: 15,
    width: '100%',
  },
  registerButtonStyle: {
    paddingVertical: 12,
    borderColor: theme.colors.primary, // Borda com a cor primária
  },
  registerButtonTitle: {
    color: theme.colors.primary, // Texto com a cor primária
  },
  hint: {
    marginTop: 20,
    textAlign: 'center' as const,
    color: theme.colors.text,
  },
  credentials: {
    marginTop: 10,
    textAlign: 'center' as const,
    color: theme.colors.text,
    fontSize: 12,
  },
};

const Container = styled.View`
  flex: 1;
  padding: 20px;
  justify-content: center;
  background-color: ${theme.colors.background};
`;

// Componente para a Logo
const Logo = styled.Image`
  width: 100px;
  height: 100px;
  align-self: center;
  margin-bottom: 20px;
`;

const Title = styled.Text`
  font-size: 28px; /* Aumentei um pouco */
  font-weight: bold;
  text-align: center;
  margin-bottom: 30px;
  color: ${theme.colors.primary}; /* Usei a cor primária */
`;

const ErrorText = styled.Text`
  color: ${theme.colors.error};
  text-align: center;
  margin-bottom: 15px;
  font-weight: 500;
`;

// NOVO COMPONENTE DE ESTILO PARA SUCESSO
const SuccessText = styled.Text`
  color: ${theme.colors.success};
  text-align: center;
  margin-bottom: 15px;
  font-weight: 500;
`;

export default LoginScreen;