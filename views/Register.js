import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, radius } from '../styles/theme';
import styles from '../styles/registerStyles';
import { useAuth } from '../context/AuthContext';
import { getRoles } from '../api/RolApi';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Register({ navigation }) {
  const { signUp } = useAuth();
  const [roles, setRoles] = useState([]);
  const [rolId, setRolId] = useState(null);
  const [username, setUsername] = useState('');
  const [ci, setCi] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verPassword, setVerPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getRoles()
      .then(setRoles)
      .catch(() => setError('No se pudieron cargar los roles. Revisa la conexión con el servidor.'));
  }, []);

  const rolSeleccionado = roles.find((r) => r._id === rolId);

  const handleRegister = async () => {
    setError('');
    if (!username || !email || !password || !rolId) {
      setError('Completa todos los campos y selecciona un rol');
      return;
    }
    setLoading(true);
    try {
      await signUp({
        username: username.trim(),
        email: email.trim(),
        password,
        rolId,
        ci: ci.trim() || undefined, // opcional, solo se manda si el usuario lo llenó
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Text style={typography.h3}>Crear Cuenta</Text>
          <View style={{ width: 22 }} />
        </View>

        <Input
          label="Nombre de usuario"
          placeholder="Tu Nombre"
          value={username}
          onChangeText={setUsername}
        />
        <Input
          label="CI / documento de identidad (opcional)"
          placeholder="Ej: 12345678"
          value={ci}
          onChangeText={setCi}
        />
        <Input
          label="Correo"
          placeholder="tu@gmail.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <View>
          <Input
            label="Contraseña"
            placeholder="Mínimo 6 caracteres"
            secureTextEntry={!verPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.eyeButton} onPress={() => setVerPassword(!verPassword)}>
            <Ionicons name={verPassword ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>¿Cuál es tu rol?</Text>
        <View style={styles.roleRow}>
          {roles.map((rol) => {
            const selected = rolId === rol._id;
            const isDocente = rol.nombre === 'Docente';
            return (
              <TouchableOpacity
                key={rol._id}
                style={[styles.roleCard, selected && styles.roleCardSelected]}
                onPress={() => setRolId(rol._id)}
              >
                <Ionicons
                  name={isDocente ? 'easel-outline' : 'school-outline'}
                  size={22}
                  color={selected ? colors.primary : colors.textMuted}
                />
                <Text style={[styles.roleText, selected && { color: colors.primary, fontWeight: '700' }]}>
                  {rol.nombre}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {rolSeleccionado && (
          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={16} color={colors.primary} />
            <Text style={styles.infoText}>
              Tu cuenta se creará automáticamente con el rol de {rolSeleccionado.nombre}.
            </Text>
          </View>
        )}

        {!!error && <Text style={styles.error}>{error}</Text>}

        <Button title="Crear Cuenta" onPress={handleRegister} loading={loading} style={{ marginTop: spacing.sm }} />

        <TouchableOpacity style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
          <Text style={typography.bodyMuted}>
            ¿Ya tienes cuenta? <Text style={styles.link}>Ingresa aquí</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

