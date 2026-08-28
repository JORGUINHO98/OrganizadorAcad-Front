import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, priorityMeta } from '../styles/theme';
import styles from '../styles/nuevaTareaStyles';
import { crearTarea } from '../api/TareaApi';
import Input from '../components/Input';
import Button from '../components/Button';

const PRIORIDADES = ['baja', 'media', 'alta'];

const formatearFecha = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
};

export default function NuevaTarea({ route, navigation }) {
  const { materiaId } = route.params;
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaEntrega, setFechaEntrega] = useState(formatearFecha(new Date()));
  const [prioridad, setPrioridad] = useState('media');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCrear = async () => {
    setError('');
    if (!titulo.trim() || !fechaEntrega.trim()) {
      setError('El título y la fecha de entrega son obligatorios');
      return;
    }
    setLoading(true);
    try {
      await crearTarea(materiaId, {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        fechaEntrega,
        prioridad,
      });
      navigation.goBack();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={typography.h2}>Nueva tarea</Text>
          <View style={{ width: 36 }} />
        </View>

        <Input label="Título" value={titulo} onChangeText={setTitulo} />
        <Input
          label="Descripción (opcional)"
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          numberOfLines={3}
          style={{ height: 90, textAlignVertical: 'top', paddingTop: 12 }}
        />
        <Input label="Fecha de entrega" placeholder="YYYY-MM-DD" value={fechaEntrega} onChangeText={setFechaEntrega} />

        <Text style={styles.label}>Prioridad de la tarea</Text>
        <View style={styles.prioridadRow}>
          {PRIORIDADES.map((p) => {
            const meta = priorityMeta[p];
            const selected = prioridad === p;
            return (
              <TouchableOpacity
                key={p}
                onPress={() => setPrioridad(p)}
                style={[styles.prioridadChip, { borderColor: selected ? meta.color : colors.border }, selected && { backgroundColor: meta.bg }]}
              >
                <Text style={[styles.prioridadText, { color: meta.color }]}>{meta.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <Button title="Crear tarea" onPress={handleCrear} loading={loading} style={{ marginTop: spacing.md }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

