import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../styles/theme';
import styles from '../styles/welcomeStyles';
import Button from '../components/Button';

export default function Welcome({ navigation }) {
  return (
    <View style={styles.screen}>
      <View style={styles.iconCircle}>
        <Ionicons name="book-outline" size={40} color={colors.primary} />
      </View>
      <Text style={styles.title}>Organizador Académico</Text>
      <Text style={styles.subtitle}>Planifica · Organiza · Logra</Text>

      <View style={styles.illustration}>
        <Ionicons name="desktop-outline" size={64} color={colors.primary} />
      </View>

      <View style={styles.buttons}>
        <Button title="Iniciar Sesión" onPress={() => navigation.navigate('Login')} />
        <Button
          title="Crear Nueva Cuenta"
          variant="outline"
          onPress={() => navigation.navigate('Register')}
          style={{ marginTop: spacing.sm }}
        />
      </View>
    </View>
  );
}

