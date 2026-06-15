import { View, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import AppButton from '../../components/MainButton';
import { styles } from '../../styles/create.styles';

export default function Create() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TextInput 
        placeholder="Title" 
        style={styles.input} 
        placeholderTextColor="#8E8E93"
      />
      
      <TextInput 
        placeholder="Content" 
        style={[styles.input, { height: 100 }]} 
        multiline={true} 
        placeholderTextColor="#8E8E93"
      />
      
      <AppButton
        title="Create"
        onPress={() => router.replace('/(tabs)')}
      />
    </View>
  );
}