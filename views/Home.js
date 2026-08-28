import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { colors, spacing, typography } from '../styles/theme';
import styles from '../styles/homeStyles';
import { useAuth } from '../context/AuthContext';
import { getMaterias } from '../api/MateriaApi';
import { getTareasPendientes, getTareas } from '../api/TareaApi';
import Card from '../components/Card';
import PriorityBadge from '../components/PriorityBadge';
import EmptyState from '../components/EmptyState';

export default function Home({ navigation }) {
  const { user, isDocente } = useAuth();
  const [materias, setMaterias] = useState([]);
  const [pendientes, setPendientes] = useState([]);
  const [completadasCount, setCompletadasCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const cargarDatos = async () => {
    try {
      const [materiasData, pendientesData, todasData] = await Promise.all([
        getMaterias(),
        getTareasPendientes(),
        getTareas(),
      ]);
      setMaterias(materiasData);
      setPendientes(pendientesData);
      setCompletadasCount(todasData.filter((t) => t.completada).length);
    } catch (e) {
      // manejo silencioso en el dashboard
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      cargarDatos();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    cargarDatos();
  };

  const proximas = [...pendientes]
    .sort((a, b) => new Date(a.fechaEntrega) - new Date(b.fechaEntrega))
    .slice(0, 5);

  const formatearFecha = (fecha) => {
    const d = new Date(fecha);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: 60 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <View>
          <Text style={typography.h2}>¡Hola, {user?.username}!</Text>
          <Text style={typography.bodyMuted}>
            {isDocente ? 'Administra tus materias y tareas.' : 'Tienes ' + pendientes.length + ' tarea(s) pendientes esta semana.'}
          </Text>
        </View>

      </View>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Ionicons name="book-outline" size={18} color={colors.primary} />
          <Text style={styles.statNumber}>{materias.length}</Text>
          <Text style={styles.statLabel}>{isDocente ? 'Materias' : 'Inscritas'}</Text>
        </Card>
        {!isDocente && (
          <>
            <Card style={styles.statCard}>
              <Ionicons name="time-outline" size={18} color={colors.priorityAlta} />
              <Text style={styles.statNumber}>{pendientes.length}</Text>
              <Text style={styles.statLabel}>Pendientes</Text>
            </Card>
            <Card style={styles.statCard}>
              <Ionicons name="checkmark-done-outline" size={18} color={colors.success} />
              <Text style={styles.statNumber}>{completadasCount}</Text>
              <Text style={styles.statLabel}>Completadas</Text>
            </Card>
          </>
        )}
      </View>

      <Text style={[typography.h3, { marginBottom: spacing.sm }]}>Próximas Entregas</Text>

      {!loading && proximas.length === 0 && (
        <EmptyState icon="checkmark-done-outline" title="¡Todo al día!" subtitle="No tienes tareas pendientes" />
      )}

      {proximas.map((tarea) => (
        <TouchableOpacity
          key={tarea._id}
          onPress={() => navigation.navigate('TareaDetalle', { materiaId: tarea.materiaId, tareaId: tarea._id })}
        >
          <Card style={styles.tareaCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.materiaLabel}>{tarea.materiaNombre?.toUpperCase()}</Text>
              <Text style={typography.h3} numberOfLines={1}>{tarea.titulo}</Text>
              <View style={styles.fechaRow}>
                <Ionicons name="time-outline" size={12} color={colors.textLight} />
                <Text style={styles.fechaText}>{formatearFecha(tarea.fechaEntrega)}</Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              {!isDocente && <PriorityBadge prioridad={tarea.prioridad} />}
              <Ionicons name="arrow-forward" size={16} color={colors.textLight} style={{ marginTop: 8 }} />
            </View>
          </Card>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

