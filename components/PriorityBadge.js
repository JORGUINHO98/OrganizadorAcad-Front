import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { priorityMeta, radius } from '../styles/theme';

export default function PriorityBadge({ prioridad = 'media' }) {
  const meta = priorityMeta[prioridad] || priorityMeta.media;
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
      <Text style={[styles.text, { color: meta.color }]}>{meta.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: { fontSize: 11, fontWeight: '700' },
});
