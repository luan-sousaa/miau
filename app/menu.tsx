import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Menu</Text>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/opcao1')}>
        <Text style={styles.botaoTexto}>Opção 1</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/opcao2')}>
        <Text style={styles.botaoTexto}>Opção 2</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/opcao3')}>
        <Text style={styles.botaoTexto}>Opção 3</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/opcao4')}>
        <Text style={styles.botaoTexto}>Opção 4</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  botao: {
    width: '100%',
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
  },
  botaoTexto: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});
