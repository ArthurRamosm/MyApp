import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';


export default function home2() {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>
                Essa é a tela</Text>
        </View>
    );

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
    },
    texto: {
        fontSize: 18
    }
});
