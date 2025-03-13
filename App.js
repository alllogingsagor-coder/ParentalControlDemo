import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text style={{
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4a90e2',
      }}>
        ParentGuard
      </Text>
    </View>
  );
}