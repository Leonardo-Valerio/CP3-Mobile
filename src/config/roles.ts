import theme from '../styles/theme';

export const roleConfig = {
  patient: {
    label: 'Paciente',
    badgeColor: theme.colors.secondary,
  },
  doctor: {
    label: 'Médico',
    badgeColor: theme.colors.primary,
  },
  admin: {
    label: 'Administrador',
    badgeColor: theme.colors.warning,
  },
};