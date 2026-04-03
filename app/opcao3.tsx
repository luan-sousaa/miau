// Exemplo para o arquivo app/opcao2.tsx
import { View, Text, StyleSheet } from 'react-native';

export default function Opcao2Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Bem-vindo à Opção 2</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  texto: {
    fontSize: 20,
    fontWeight: 'bold'
  }
});