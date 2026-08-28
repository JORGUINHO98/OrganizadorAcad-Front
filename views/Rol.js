import { Text, TextInput, View, FlatList } from 'react-native';
import { getRoles, postRol } from '../api/RolApi';
import { useEffect, useState } from 'react';
import { colors, spacing, typography, radius } from '../styles/theme';
import Button from '../components/Button';
import styles from '../styles/rolStyles';

export default function Rol() {
  const [roles, setRoles] = useState([]);
  const [rol, setRol] = useState('');

  useEffect(() => {
    llamadaApi();
  }, []);

  async function llamadaApi() {
    const datos = await getRoles();
    setRoles(datos);
  }

  async function crearRol() {
    if (!rol.trim()) return;
    await postRol(rol.trim());
    setRol('');
    llamadaApi();
  }

  return (
    <View style={styles.screen}>
      <Text style={typography.h1}>Roles</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre del rol"
        value={rol}
        onChangeText={setRol}
      />
      <Button onPress={crearRol} title="Crear rol" />
      <FlatList
        style={styles.list}
        data={roles}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.columna}>
            <Text style={typography.body}>{item.nombre}</Text>
          </View>
        )}
      />
    </View>
  );
}

