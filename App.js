import { StyleSheet, Text, View, Image, Button, TextInput } from 'react-native';
import Cake from './assets/foo.jpg';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello world</Text>
      <Button title="Click me!" />
      <View style={{ backgroundColor: '#c1f1c1', padding: 10 }}>
        <Image source={Cake} style={{ width: 200, height: 200 }} />
        <TextInput defaultValue="Text me!" style={styles.input} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 10,
    paddingHorizontal: 10,
  }
});