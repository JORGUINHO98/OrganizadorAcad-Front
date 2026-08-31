import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Linking, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography, priorityMeta } from '../styles/theme';
import styles from '../styles/tareaDetalleStyles';
import { useAuth } from '../context/AuthContext';
import { BASE_URL } from '../api/client';
import { getTareas, toggleCompletada, actualizarTarea, eliminarTarea, subirAdjunto, eliminarAdjunto } from '../api/TareaApi';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

export default function TareaDetalle({ route, navigation }) {
  const { materiaId, tareaId } = route.params;
  const { isDocente, isEstudiante } = useAuth();
  const [tarea, setTarea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subiendo, setSubiendo] = useState(false);
  const [editarVisible, setEditarVisible] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaEntrega, setFechaEntrega] = useState('');
  const [prioridad, setPrioridad] = useState('media');
  const [error, setError] = useState('');

  const cargarTarea = async () => {
    try {
      const todas = await getTareas({ materiaId });
      setTarea(todas.find((t) => t._id === tareaId) || null);
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarTarea();
    }, [tareaId])
  );

  const handleToggle = async () => {
    try {
      await toggleCompletada(materiaId, tareaId);
      cargarTarea();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  const handleEliminar = () => {
    const eliminar = async () => {
      try {
        await eliminarTarea(materiaId, tareaId);
        navigation.goBack();
      } catch (e) {
        Alert.alert('Error', e.message);
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('¿Seguro que quieres eliminar esta tarea?')) eliminar();
      return;
    }

    Alert.alert('Eliminar tarea', '¿Seguro que quieres eliminarla?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: eliminar },
    ]);
  };

  const abrirEditar = () => {
    setTitulo(tarea.titulo || '');
    setDescripcion(tarea.descripcion || '');
    setFechaEntrega(tarea.fechaEntrega ? tarea.fechaEntrega.slice(0, 10) : '');
    setPrioridad(tarea.prioridad || 'media');
    setError('');
    setEditarVisible(true);
  };

  const handleEditar = async () => {
    if (!titulo.trim() || !fechaEntrega.trim()) {
      setError('El título y la fecha de entrega son obligatorios');
      return;
    }
    setGuardando(true);
    setError('');
    try {
      await actualizarTarea(materiaId, tareaId, {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        fechaEntrega: fechaEntrega.trim(),
        prioridad,
      });
      setEditarVisible(false);
      cargarTarea();
    } catch (e) {
      setError(e.message);
    } finally {
      setGuardando(false);
    }
  };

  const handleSubirArchivo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      // Se pasa el asset completo (incluye "file", el File real del
      // navegador cuando corre en web) — subirAdjunto decide cómo
      // armar el FormData según la plataforma.
      const file = result.assets[0];
      setSubiendo(true);
      await subirAdjunto(materiaId, tareaId, file);
      cargarTarea();
    } catch (e) {
      Alert.alert('Error al subir archivo', e.message);
    } finally {
      setSubiendo(false);
    }
  };

  const handleEliminarArchivo = () => {
    const eliminar = async () => {
      try {
        await eliminarAdjunto(materiaId, tareaId);
        cargarTarea();
      } catch (e) {
        Alert.alert('Error', e.message);
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('¿Quitar el archivo adjunto?')) eliminar();
      return;
    }

    Alert.alert('Eliminar archivo', '¿Quitar el archivo adjunto?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: eliminar,
      },
    ]);
  };

  const handleAbrirArchivo = () => {
    if (tarea?.archivoAdjunto?.url) {
      Linking.openURL(BASE_URL + tarea.archivoAdjunto.url);
    }
  };

  if (loading || !tarea) {
    return (
      <View style={styles.screen}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const meta = priorityMeta[tarea.prioridad] || priorityMeta.media;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing.lg, paddingTop: 60 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        {isDocente && (
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={abrirEditar} style={styles.iconButton}>
              <Ionicons name="create-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleEliminar} style={styles.iconButton}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Card style={{ marginBottom: spacing.md }}>
        <Text style={typography.h1}>{tarea.titulo}</Text>
        <View style={[styles.priorityTag, { backgroundColor: meta.bg }]}>
          <Text style={[styles.priorityTagText, { color: meta.color }]}>Prioridad {meta.label}</Text>
        </View>
        {!!tarea.descripcion && <Text style={[typography.body, { marginTop: spacing.md }]}>{tarea.descripcion}</Text>}
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color={colors.textMuted} />
          <Text style={styles.infoText}>Entrega: {new Date(tarea.fechaEntrega).toLocaleDateString()}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="school-outline" size={16} color={colors.textMuted} />
          <Text style={styles.infoText}>{tarea.materiaNombre}</Text>
        </View>
      </Card>

      {isEstudiante && (
        <Button
          title={tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
          icon={tarea.completada ? 'refresh-outline' : 'checkmark-done-outline'}
          variant={tarea.completada ? 'outline' : 'primary'}
          onPress={handleToggle}
          style={{ marginBottom: spacing.md }}
        />
      )}

      <Card>
        <Text style={typography.h3}>Archivo de evidencia</Text>
        <Text style={[typography.bodyMuted, { marginBottom: spacing.md }]}>Sube tu entrega en PDF o Word</Text>

        {tarea.archivoAdjunto?.url ? (
          <View>
            <TouchableOpacity style={styles.fileRow} onPress={handleAbrirArchivo}>
              <Ionicons name="document-attach-outline" size={22} color={colors.primary} />
              <Text style={styles.fileName} numberOfLines={1}>{tarea.archivoAdjunto.nombreOriginal}</Text>
              <Ionicons name="open-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
            {isEstudiante && (
              <Button title="Eliminar archivo" variant="ghost" icon="trash-outline" onPress={handleEliminarArchivo} style={{ marginTop: spacing.sm }} />
            )}
          </View>
        ) : isEstudiante ? (
          <Button title="Subir archivo" icon="cloud-upload-outline" onPress={handleSubirArchivo} loading={subiendo} />
        ) : (
          <Text style={typography.bodyMuted}>El estudiante aún no ha subido evidencia</Text>
        )}
      </Card>

      <Modal visible={editarVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <ScrollView contentContainerStyle={styles.modalContent} keyboardShouldPersistTaps="handled">
            <View style={styles.modalHeader}>
              <Text style={typography.h2}>Editar tarea</Text>
              <TouchableOpacity onPress={() => setEditarVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <Input label="Título" value={titulo} onChangeText={setTitulo} />
            <Input label="Descripción" value={descripcion} onChangeText={setDescripcion} multiline />
            <Input label="Fecha de entrega" placeholder="YYYY-MM-DD" value={fechaEntrega} onChangeText={setFechaEntrega} />
            <Text style={styles.label}>Prioridad</Text>
            <View style={styles.prioridadRow}>
              {['baja', 'media', 'alta'].map((opcion) => {
                const opcionMeta = priorityMeta[opcion];
                const seleccionada = prioridad === opcion;
                return (
                  <TouchableOpacity
                    key={opcion}
                    onPress={() => setPrioridad(opcion)}
                    style={[styles.prioridadChip, { borderColor: seleccionada ? opcionMeta.color : colors.border }, seleccionada && { backgroundColor: opcionMeta.bg }]}
                  >
                    <Text style={[styles.prioridadText, { color: opcionMeta.color }]}>{opcionMeta.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {!!error && <Text style={styles.error}>{error}</Text>}
            <Button title="Guardar cambios" onPress={handleEditar} loading={guardando} />
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}

