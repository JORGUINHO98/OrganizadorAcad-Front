import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography, radius, shadow } from '../styles/theme';
import styles from '../styles/materiasStyles';
import { useAuth } from '../context/AuthContext';
import { getMaterias, crearMateria } from '../api/MateriaApi';
import { getTareas } from '../api/TareaApi';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import Input from '../components/Input';
import Button from '../components/Button';

const COLORES = ['#2F80ED', '#EB5757', '#2ECC71', '#9B51E0'];
const colorPorId = (id) => COLORES[id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % COLORES.length];

export default function Materias({ navigation }) {
  const { isDocente } = useAuth();
  const [materias, setMaterias] = useState([]);
  const [conteoTareas, setConteoTareas] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [nombre, setNombre] = useState('');
  const [creando, setCreando] = useState(false);
  const [error, setError] = useState('');

  const cargarMaterias = async () => {
    try {
      const data = await getMaterias();
      setMaterias(data);
      const tareas = await getTareas();
      const conteo = {};
      tareas.forEach((t) => {
        conteo[t.materiaId] = (conteo[t.materiaId] || 0) + 1;
      });
      setConteoTareas(conteo);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarMaterias();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    cargarMaterias();
  };

  const handleCrear = async () => {
    if (!nombre.trim()) return;
    setCreando(true);
    setError('');
    try {
      await crearMateria(nombre.trim());
      setNombre('');
      setModalVisible(false);
      cargarMaterias();
    } catch (e) {
      setError(e.message);
    } finally {
      setCreando(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={typography.h2}>Mis Materias</Text>
          <Text style={typography.bodyMuted}>{materias.length} en total</Text>
        </View>
      </View>

      <FlatList
        data={materias}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          !loading && (
            <EmptyState
              icon="book-outline"
              title={isDocente ? 'Aún no creaste materias' : 'Sin materias inscritas'}
              subtitle={isDocente ? 'Toca "Nueva Materia" para empezar' : 'Tu docente debe inscribirte'}
            />
          )
        }
        renderItem={({ item }) => {
          const color = colorPorId(item._id);

          return (
            <TouchableOpacity
              style={styles.materiaWrapper}
              onPress={() => navigation.navigate('MateriaDetalle', { materiaId: item._id })}
              activeOpacity={0.85}
            >
              <Card style={styles.materiaCard} padded={false}>
                <View style={[styles.cover, { backgroundColor: color }]}>
                  <View style={styles.coverCircleLarge} />
                  <View style={styles.coverCircleSmall} />
                  <Ionicons name="book-outline" size={30} color="rgba(255,255,255,0.88)" />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.materiaName} numberOfLines={1}>{item.nombre}</Text>
                  <Text style={styles.materiaSubtitle} numberOfLines={1}>
                    {item.usuarioId?.username ? 'Docente: ' + item.usuarioId.username : 'Docente: No asignado'}
                  </Text>
                  <View style={styles.cardFooter}>
                    <Text style={styles.tareaCountText}>
                      {conteoTareas[item._id] || 0} tareas
                    </Text>
                    <Ionicons name="arrow-forward" size={14} color={colors.textLight} />
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          );
        }}
      />

      {isDocente && (
        <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={20} color={colors.textInverse} />
          <Text style={styles.fabText}>Nueva Materia</Text>
        </TouchableOpacity>
      )}

      <Modal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={typography.h2}>Nueva materia</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <Input label="Nombre de la materia" placeholder="Ej: Matemáticas" value={nombre} onChangeText={setNombre} />
            {!!error && <Text style={styles.error}>{error}</Text>}
            <Button title="Crear materia" onPress={handleCrear} loading={creando} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

