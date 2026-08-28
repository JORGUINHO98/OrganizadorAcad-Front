import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography, radius } from '../styles/theme';
import styles from '../styles/tareasStyles';
import { useAuth } from '../context/AuthContext';
import { getTareas, toggleCompletada } from '../api/TareaApi';
import Card from '../components/Card';
import PriorityBadge from '../components/PriorityBadge';
import EmptyState from '../components/EmptyState';

const FILTROS = [
  { key: 'todas', label: 'Todas' },
  { key: 'pendientes', label: 'Pendientes' },
  { key: 'completadas', label: 'Completadas' },
];

export default function Tareas({ navigation }) {
  const { isDocente } = useAuth();
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filtro, setFiltro] = useState('todas');

  const cargarTareas = async () => {
    try {
      const params = {};
      if (filtro === 'pendientes') params.completada = false;
      if (filtro === 'completadas') params.completada = true;
      const data = await getTareas(params);
      setTareas(data);
    } catch (e) {
      // manejo silencioso
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarTareas();
    }, [filtro])
  );

  const onRefresh = () => {
    setRefreshing(true);
    cargarTareas();
  };

  const handleToggle = async (tarea) => {
    try {
      await toggleCompletada(tarea.materiaId, tarea._id);
      cargarTareas();
    } catch (e) {
      // silencioso
    }
  };

  const ordenadas = [...tareas].sort((a, b) => new Date(a.fechaEntrega) - new Date(b.fechaEntrega));

  return (
    <View style={styles.screen}>
      <Text style={[typography.h1, { paddingHorizontal: spacing.lg }]}>Tareas</Text>

      {!isDocente && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtrosRow} contentContainerStyle={{ paddingHorizontal: spacing.lg }}>
          {FILTROS.map((f) => (
            <TouchableOpacity
              key={f.key}
              onPress={() => setFiltro(f.key)}
              style={[styles.filtroChip, filtro === f.key && styles.filtroChipActive]}
            >
              <Text style={[styles.filtroText, filtro === f.key && styles.filtroTextActive]}>{f.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <FlatList
        data={ordenadas}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: spacing.sm }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={!loading && <EmptyState icon="clipboard-outline" title="No hay tareas aquí" subtitle="Prueba con otro filtro" />}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('TareaDetalle', { materiaId: item.materiaId, tareaId: item._id })}
          >
            <Card style={styles.tareaCard}>
              {!isDocente && (
                <TouchableOpacity
                  onPress={(event) => {
                    event.stopPropagation();
                    handleToggle(item);
                  }}
                >
                  <Ionicons name={item.completada ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={item.completada ? colors.success : colors.border} />
                </TouchableOpacity>
              )}
              <View style={{ flex: 1, marginLeft: spacing.sm }}>
                <Text style={[typography.h3, item.completada && { textDecorationLine: 'line-through', color: colors.textMuted }]} numberOfLines={1}>
                  {item.titulo}
                </Text>
                <Text style={typography.bodyMuted} numberOfLines={1}>{item.materiaNombre}</Text>
                <Text style={styles.metaText}>Entrega: {new Date(item.fechaEntrega).toLocaleDateString()}</Text>
              </View>
              {!isDocente && <PriorityBadge prioridad={item.prioridad} />}
            </Card>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

