import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography } from '../styles/theme';
import styles from '../styles/materiaDetalleStyles';
import { useAuth } from '../context/AuthContext';
import { getMateriaById, actualizarMateria, eliminarMateria, inscribirEstudiante, quitarEstudiante } from '../api/MateriaApi';
import { getTareas, toggleCompletada } from '../api/TareaApi';
import { buscarEstudiantes } from '../api/UserApi';
import Card from '../components/Card';
import PriorityBadge from '../components/PriorityBadge';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import Button from '../components/Button';

const FILTROS = ['Todas', 'Pendientes', 'Completadas'];

export default function MateriaDetalle({ route, navigation }) {
  const { materiaId } = route.params;
  const { isDocente } = useAuth();
  const [materia, setMateria] = useState(null);
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState('Todas');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editarModalVisible, setEditarModalVisible] = useState(false);
  const [nombreMateria, setNombreMateria] = useState('');
  const [inscribiendo, setInscribiendo] = useState(false);
  const [guardandoMateria, setGuardandoMateria] = useState(false);
  const [error, setError] = useState('');

  // Búsqueda de estudiantes por nombre o CI
  const [busqueda, setBusqueda] = useState('');
  const [resultados, setResultados] = useState([]);
  const [buscando, setBuscando] = useState(false);
  const [busquedaError, setBusquedaError] = useState('');

  const cargarDatos = async () => {
    try {
      const [materiaData, tareasData] = await Promise.all([
        getMateriaById(materiaId),
        getTareas({ materiaId }),
      ]);
      setMateria(materiaData);
      setTareas(tareasData);
    } catch (e) {
      // manejo silencioso
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [materiaId])
  );

  const onRefresh = () => {
    setRefreshing(true);
    cargarDatos();
  };

  const handleToggle = async (tarea) => {
    try {
      await toggleCompletada(materiaId, tarea._id);
      cargarDatos();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  // Ya no se inscribe por ID: se busca por nombre o CI y se toca al
  // estudiante correcto en la lista de resultados.
  const handleBuscar = async (texto) => {
    setBusqueda(texto);
    setBusquedaError('');

    if (texto.trim().length < 2) {
      setResultados([]);
      return;
    }

    setBuscando(true);
    try {
      const data = await buscarEstudiantes(texto.trim());
      // No mostramos estudiantes que ya están inscritos en esta materia
      const yaInscritosIds = new Set((materia?.estudiantes || []).map((e) => e._id));
      setResultados(data.filter((e) => !yaInscritosIds.has(e._id)));
      if (data.length === 0) {
        setBusquedaError('No se encontró ningún estudiante con ese nombre o CI');
      }
    } catch (e) {
      setBusquedaError(e.message);
      setResultados([]);
    } finally {
      setBuscando(false);
    }
  };

  const handleSeleccionarEstudiante = async (estudiante) => {
    setInscribiendo(true);
    setError('');
    try {
      await inscribirEstudiante(materiaId, estudiante._id);
      setBusqueda('');
      setResultados([]);
      setModalVisible(false);
      cargarDatos();
    } catch (e) {
      setError(e.message);
    } finally {
      setInscribiendo(false);
    }
  };

  const cerrarModalInscribir = () => {
    setModalVisible(false);
    setBusqueda('');
    setResultados([]);
    setBusquedaError('');
    setError('');
  };

  const abrirEditar = () => {
    setNombreMateria(materia?.nombre || '');
    setError('');
    setEditarModalVisible(true);
  };

  const handleEditar = async () => {
    if (!nombreMateria.trim()) return;
    setGuardandoMateria(true);
    setError('');
    try {
      await actualizarMateria(materiaId, nombreMateria.trim());
      setEditarModalVisible(false);
      cargarDatos();
    } catch (e) {
      setError(e.message);
    } finally {
      setGuardandoMateria(false);
    }
  };

  const handleQuitarEstudiante = (estudiante) => {
    const nombre = estudiante?.username || estudiante?.email || 'este estudiante';
    const quitar = async () => {
      try {
        await quitarEstudiante(materiaId, estudiante?._id || estudiante);
        cargarDatos();
      } catch (e) {
        Alert.alert('Error', e.message);
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('¿Quitar a ' + nombre + ' de esta materia?')) quitar();
      return;
    }

    Alert.alert('Quitar estudiante', '¿Quitar a ' + nombre + ' de esta materia?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: quitar },
    ]);
  };

  const eliminar = async () => {
    try {
      await eliminarMateria(materiaId);
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  const handleEliminarMateria = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('¿Seguro que quieres eliminar esta materia? Se perderán todas sus tareas.')) eliminar();
      return;
    }

    Alert.alert('Eliminar materia', '¿Seguro? Se perderán todas sus tareas.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: eliminar },
    ]);
  };

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === 'Pendientes') return !t.completada;
    if (filtro === 'Completadas') return t.completada;
    return true;
  });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        {isDocente && (
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={abrirEditar} style={styles.iconButton}>
              <Ionicons name="create-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleEliminarMateria} style={styles.iconButton}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={{ paddingHorizontal: spacing.lg }}>
        {materia?.usuarioId?.username && (
          <Text style={styles.docenteLabel}>Docente: {materia.usuarioId.username}</Text>
        )}
        <Text style={typography.h1}>{materia?.nombre}</Text>
      </View>

      {isDocente && (
        <View style={styles.studentsSection}>
          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.inscribirLink}>
            <Ionicons name="person-add-outline" size={14} color={colors.primary} />
            <Text style={styles.inscribirText}>
              Inscribir estudiante ({materia?.estudiantes?.length || 0})
            </Text>
          </TouchableOpacity>
          {(materia?.estudiantes || []).length > 0 && (
            <View style={styles.studentHeader}>
              <Text style={styles.studentHeaderName}>Nombre</Text>
              <Text style={styles.studentHeaderEmail}>Email</Text>
              <View style={styles.removeSpace} />
            </View>
          )}
          {(materia?.estudiantes || []).map((estudiante) => (
            <View key={estudiante._id || estudiante} style={styles.studentRow}>
              <Text style={[typography.body, styles.studentName]} numberOfLines={1}>{estudiante.username || 'Estudiante'}</Text>
              <Text style={[typography.caption, styles.studentEmail]} numberOfLines={1}>{estudiante.email || 'Sin email'}</Text>
              <TouchableOpacity onPress={() => handleQuitarEstudiante(estudiante)}>
                <Ionicons name="close-circle-outline" size={20} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {!isDocente && (
        <View style={styles.filtrosRow}>
          {FILTROS.map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFiltro(f)}
              style={[styles.filtroChip, filtro === f && styles.filtroChipActive]}
            >
              <Text style={[styles.filtroText, filtro === f && styles.filtroTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <FlatList
        data={tareasFiltradas}
        keyExtractor={(item) => String(item._id)}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: spacing.sm }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          !loading && <EmptyState icon="clipboard-outline" title="Sin tareas aquí" subtitle="Prueba con otro filtro" />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('TareaDetalle', { materiaId, tareaId: item._id })}
          >
            <Card style={styles.tareaCard}>
              {!isDocente && (
                <TouchableOpacity
                  onPress={(event) => {
                    event.stopPropagation();
                    handleToggle(item);
                  }}
                >
                  <Ionicons
                    name={item.completada ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={item.completada ? colors.success : colors.border}
                  />
                </TouchableOpacity>
              )}
              <View style={{ flex: 1, marginLeft: spacing.sm }}>
                <Text
                  style={[typography.h3, item.completada && { textDecorationLine: 'line-through', color: colors.textMuted }]}
                  numberOfLines={1}
                >
                  {item.titulo}
                </Text>
                {!!item.descripcion && (
                  <Text style={typography.bodyMuted} numberOfLines={1}>{item.descripcion}</Text>
                )}
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={12} color={colors.textLight} />
                  <Text style={styles.metaText}>
                    Entrega {new Date(item.fechaEntrega).toLocaleDateString()}
                  </Text>
                  {item.archivoAdjunto?.url && (
                    <>
                      <Ionicons name="attach-outline" size={12} color={colors.textLight} style={{ marginLeft: 8 }} />
                      <Text style={styles.metaText}>adjunto</Text>
                    </>
                  )}
                </View>
              </View>
              {!isDocente && <PriorityBadge prioridad={item.prioridad} />}
            </Card>
          </TouchableOpacity>
        )}
      />

      {isDocente && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('NuevaTarea', { materiaId })}
        >
          <Ionicons name="add" size={20} color={colors.textInverse} />
          <Text style={styles.fabText}>Nueva Tarea</Text>
        </TouchableOpacity>
      )}

      <Modal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={typography.h2}>Inscribir estudiante</Text>
              <TouchableOpacity onPress={cerrarModalInscribir}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <Input
              label="Buscar por nombre o CI"
              placeholder="Ej: Juan Pérez"
              value={busqueda}
              onChangeText={handleBuscar}
              autoCapitalize="none"
            />

            {buscando && <Text style={typography.bodyMuted}>Buscando...</Text>}
            {!!busquedaError && !buscando && <Text style={styles.error}>{busquedaError}</Text>}

            {resultados.map((estudiante) => (
              <TouchableOpacity
                key={estudiante._id}
                style={styles.studentRow}
                onPress={() => handleSeleccionarEstudiante(estudiante)}
                disabled={inscribiendo}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[typography.body, styles.studentName]} numberOfLines={1}>
                    {estudiante.username}
                  </Text>
                  <Text style={[typography.caption, styles.studentEmail]} numberOfLines={1}>
                    {estudiante.email}{estudiante.ci ? ' · CI: ' + estudiante.ci : ''}
                  </Text>
                </View>
                <Ionicons name="add-circle-outline" size={22} color={colors.primary} />
              </TouchableOpacity>
            ))}

            {!!error && <Text style={styles.error}>{error}</Text>}
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Modal visible={editarModalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={typography.h2}>Editar materia</Text>
              <TouchableOpacity onPress={() => setEditarModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <Input label="Nombre de la materia" value={nombreMateria} onChangeText={setNombreMateria} />
            {!!error && <Text style={styles.error}>{error}</Text>}
            <Button title="Guardar cambios" onPress={handleEditar} loading={guardandoMateria} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

