import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer screenOptions={{ headerShown: true }}>
        
        {/* Agora o index é a tela principal do menu */}
        <Drawer.Screen
          name="index"
          options={{
            drawerLabel: 'Início',
            title: 'Tela Inicial',
          }}
        />

        <Drawer.Screen
          name="menu"
          options={{
            drawerLabel: 'Menu',
            title: 'Menu',
          }}
        />
        
        {/* O explore virou a Opção 2 */}
        <Drawer.Screen
          name="explore" 
          options={{
            drawerLabel: 'Explorar',
            title: 'Explorar',
          }}
        />

        <Drawer.Screen
          name="opcao3"
          options={{
            drawerLabel: 'Opção 3',
            title: 'Opção 3',
          }}
        />

      </Drawer>
    </GestureHandlerRootView>
  );
}