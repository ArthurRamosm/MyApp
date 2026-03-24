import { useRouter } from 'expo-router';
import { View, Button, TextInput, StyleSheet } from 'react-native';

export default function Login() {

  const router = useRouter();

  function navegar() {
    router.push('/home');
  }
  function navegarHome2() {
    router.push('/home2')
  }

  return (
    <View style={styles.container}>
      <Button title='Home 1' onPress={navegar} />
      <View style={{ marginTop: 16 }}></View>
      <Button title='Home 2' onPress={navegarHome2}></Button>

      <TextInput placeholder="Usuario" />
      <TextInput placeholder="Senha" secureTextEntry={true} />
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  InputUsuario: {
    width: '80%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    borderRadius: 5,
    paddingHorizontal: 10, 0
  }
});
