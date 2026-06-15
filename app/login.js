import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '../styles/login.styles';
import AppButton from '../components/MainButton';

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Foo News🔔</Text>
      <Text style={styles.subtitle}>Welcome back! Your premium portal to the latest foo.</Text>
      
      <TextInput 
        placeholder="Email address" 
        style={styles.input} 
        placeholderTextColor="#8E8E93" 
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput 
        placeholder="Password" 
        style={styles.input} 
        secureTextEntry={true} 
        placeholderTextColor="#8E8E93" 
      />

      <TouchableOpacity style={{ alignItems: 'flex-end', marginBottom: 20 }}>
        <Text style={{ color: '#007AFF', fontSize: 14, fontWeight: '500' }}>Forgot Password?</Text>
      </TouchableOpacity>
      
      <AppButton
        title="Let's go!"
        onPress={() => router.replace('/(tabs)')}
      />
    </View>
  );
}