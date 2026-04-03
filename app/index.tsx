import { StyleSheet, View, Image, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/catlogo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/menu')}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 40,
  },
  botao: {
    backgroundColor: '#333',
    paddingHorizontal: 48,
    paddingVertical: 14,
    borderRadius: 10,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
