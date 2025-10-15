// --- IMPORTAÇÕES --- //
import React, { useState, useMemo } from 'react'; // Adicionado useMemo
import styled from 'styled-components/native';
import { ScrollView, ViewStyle, Alert } from 'react-native'; // Adicionado Alert
import { Button } from 'react-native-elements';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import theme from '../styles/theme';
import Header from '../components/Header';
import DoctorList from '../components/DoctorList';
import TimeSlotList from '../components/TimeSlotList';
import { notificationService } from '../services/notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
// --- MUDANÇA 1: Importar o Calendário e a configuração de Localização --- //
import { Calendar, LocaleConfig } from 'react-native-calendars';

// --- MUDANÇA 2: Configurar o calendário para Português --- //
LocaleConfig.locales['pt-br'] = {
  monthNames: ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],
  monthNamesShort: ['Jan.','Fev.','Mar.','Abr.','Mai.','Jun.','Jul.','Ago.','Set.','Out.','Nov.','Dez.'],
  dayNames: ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'],
  dayNamesShort: ['DOM','SEG','TER','QUA','QUI','SEX','SÁB'],
  today: 'Hoje'
};
LocaleConfig.defaultLocale = 'pt-br';

// --- TIPAGENS --- //
type CreateAppointmentScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CreateAppointment'>;
};
interface Appointment {
  id: string; patientId: string; patientName: string; doctorId: string; doctorName: string; date: string; time: string; specialty: string; status: 'pending' | 'confirmed' | 'cancelled';
}
interface Doctor {
  id: string; name: string; specialty: string; image: string;
}

// --- MUDANÇA 3: Atualizar dados mockados para usar imagens locais (consistência) --- //
const availableDoctors: Doctor[] = [
  { id: '1', name: 'Dr. João Silva', specialty: 'Cardiologia', image: 'doctor-male.png' },
  { id: '2', name: 'Dra. Maria Santos', specialty: 'Pediatria', image: 'doctor-female.png' },
  { id: '3', name: 'Dr. Pedro Oliveira', specialty: 'Ortopedia', image: 'doctor-male.png' },
];

// --- COMPONENTE PRINCIPAL --- //
const CreateAppointmentScreen: React.FC = () => {
  const { user } = useAuth(); 
  const navigation = useNavigation<CreateAppointmentScreenProps['navigation']>();
  
  // --- MUDANÇA 4: O estado 'date' agora armazena a data no formato 'AAAA-MM-DD' --- //
  const [date, setDate] = useState(''); 
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreateAppointment = async () => {
    // A lógica de criação de consulta continua a mesma...
    setLoading(true);
    setError('');
    if (!date || !selectedTime || !selectedDoctor) {
      setError('Por favor, selecione uma data, um médico e um horário.');
      setLoading(false);
      return;
    }
    // ... (resto da função é igual)
    try {
      const storedAppointments = await AsyncStorage.getItem('@MedicalApp:appointments');
      const appointments: Appointment[] = storedAppointments ? JSON.parse(storedAppointments) : [];
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        patientId: user?.id || '',
        patientName: user?.name || '',
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date,
        time: selectedTime,
        specialty: selectedDoctor.specialty,
        status: 'pending',
      };
      appointments.push(newAppointment);
      await AsyncStorage.setItem('@MedicalApp:appointments', JSON.stringify(appointments));
      await notificationService.notifyNewAppointment(selectedDoctor.id, newAppointment);
      Alert.alert('Sucesso', 'Consulta agendada com sucesso!');
      navigation.goBack();
    } catch (err) {
      setError('Erro ao agendar consulta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // --- MUDANÇA 5: Criar objeto de marcação para o calendário --- //
  // useMemo otimiza a performance, evitando que o objeto seja recriado a cada renderização
  const markedDates = useMemo(() => {
    if (!date) return {};
    return {
      [date]: {
        selected: true,
        selectedColor: theme.colors.primary,
        dotColor: theme.colors.primary,
        marked: true,
      },
    };
  }, [date]);

  // --- RENDERIZAÇÃO DO COMPONENTE (JSX) --- //
  return (
    <Container>
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Title>Agendar Consulta</Title>

        {/* --- MUDANÇA 6: Substituir o Input de data pelo componente Calendar --- */}
        <SectionTitle>1. Selecione a Data</SectionTitle>
        <Calendar
          onDayPress={(day) => {
            setDate(day.dateString); // Atualiza o estado com a data selecionada (formato AAAA-MM-DD)
          }}
          markedDates={markedDates} // Passa as datas marcadas para o calendário
          theme={{
            backgroundColor: theme.colors.background,
            calendarBackground: theme.colors.white,
            textSectionTitleColor: theme.colors.primary,
            selectedDayBackgroundColor: theme.colors.primary,
            selectedDayTextColor: '#ffffff',
            todayTextColor: theme.colors.primary,
            dayTextColor: theme.colors.text,
            arrowColor: theme.colors.primary,
            monthTextColor: theme.colors.primary,
          }}
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 8,
            marginBottom: 20,
          }}
        />

        <SectionTitle>2. Selecione um Horário</SectionTitle>
        <TimeSlotList
          onSelectTime={setSelectedTime}
          selectedTime={selectedTime}
        />

        <SectionTitle>3. Selecione um Médico</SectionTitle>
        <DoctorList
          doctors={availableDoctors}
          onSelectDoctor={setSelectedDoctor}
          selectedDoctorId={selectedDoctor?.id}
        />

        {error ? <ErrorText>{error}</ErrorText> : null}

        <Button
          title="Agendar"
          onPress={handleCreateAppointment}
          loading={loading}
          containerStyle={styles.button as ViewStyle}
          buttonStyle={styles.buttonStyle}
        />
        <Button
          title="Cancelar"
          onPress={() => navigation.goBack()}
          type="outline" // Estilo consistente com as outras telas
          containerStyle={styles.button as ViewStyle}
          buttonStyle={styles.cancelButton}
          titleStyle={styles.cancelButtonTitle}
        />
      </ScrollView>
    </Container>
  );
};

// --- ESTILOS --- //
const styles = {
  scrollContent: { padding: 20, paddingBottom: 40 },
  button: { marginTop: 10, width: '100%' },
  buttonStyle: { backgroundColor: theme.colors.primary, paddingVertical: 12 },
  cancelButton: { borderColor: theme.colors.secondary, paddingVertical: 12 },
  cancelButtonTitle: { color: theme.colors.secondary },
};
const Container = styled.View`
  flex: 1;
  background-color: ${theme.colors.background};
`;
const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: ${theme.colors.primary};
  margin-bottom: 20px;
  text-align: center;
`;
const SectionTitle = styled.Text`
  font-size: 20px;
  font-weight: 600;
  color: ${theme.colors.text};
  margin-bottom: 15px;
  margin-top: 10px;
`;
const ErrorText = styled.Text`
  color: ${theme.colors.error};
  text-align: center;
  margin-bottom: 10px;
`;

export default CreateAppointmentScreen;