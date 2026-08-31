import React from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../styles/theme';
import styles from '../styles/userStyles';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const OPCIONES = [
  { icon: 'person-outline', label: 'Editar Perfil' },
  { icon: 'key-outline', label: 'Cambiar Contraseña' },
  { icon: 'notifications-outline', label: 'Notificaciones' },
  { icon: 'document-lock-outline', label: 'Políticas de Privacidad' },
];

export default function User() {
  const { user, signOut } = useAuth();

  const handleCerrarSesion = () => {
    if (Platform.OS === 'web') {
      signOut();
      return;
    }

    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Cerrar sesión', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Mi Perfil</Text>

      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={34} color={colors.primary} />
        </View>
        <Text style={styles.name}>{user?.username}</Text>
        <Text style={typography.bodyMuted}>{user?.email}</Text>
        <View style={styles.rolBadge}>
          <Text style={styles.rolText}>{user?.rol?.nombre?.toUpperCase()}</Text>
        </View>
      </View>
      {/* <View style={styles.options}>
        {OPCIONES.map((op) => (
          <TouchableOpacity key={op.label} style={styles.optionRow}>
            <Ionicons name={op.icon} size={18} color={colors.textMuted} />
            <Text style={styles.optionText}>{op.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textLight} />
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.optionRow}>
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
          <Text style={[styles.optionText, { color: colors.danger }]}>Eliminar Cuenta</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.textLight} />
        </TouchableOpacity>
      </View> */}

      <Button
        title="Cerrar Sesión"
        variant="outline"
        icon="log-out-outline"
        onPress={handleCerrarSesion}
        style={{ marginTop: spacing.lg }}
      />
    </ScrollView>
  );
}

