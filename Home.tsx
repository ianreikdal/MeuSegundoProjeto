import React from "react";
import {Pressable, StyleSheet, Text, View} from "react-native";
 
type HomeProps = {
  nome: string;
  onLogout: () => void;
};
 
function Home ({nome, onLogout}: HomeProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Home</Text>
            <Text style={styles.bemVindo}>Bem vindo, {nome}!</Text>
 
            <Pressable style={styles.botao} onPress={onLogout}>
                <Text style={styles.textBotao}>Sair</Text>
            </Pressable>
        </View>
    )
}
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: '#0f172a',
            justifyContent: 'center',
            paddingHorizontal: 24,
        },
        titulo: {
            color: '#f8fafc',
            fontSize: 30,
            fontWeight: '700',
            marginBottom: 12,
        },
        bemVindo: {
            color: '#e2e8f0',
            fontSize: 20,
            fontWeight: '600',
            marginBottom: 24,
            textAlign: 'center',
        },
        botao: {
            backgroundColor: '#6366f1',
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 36,
            alignItems: 'center',
        },
        textBotao: {
            color: '#ffffff',
            fontSize: 16,
            fontWeight: '700',
        }
           
    }
);
export default Home;