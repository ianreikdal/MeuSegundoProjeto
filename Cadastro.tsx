import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Usuario } from "./App";
import CustomInput from "./CustomInput";
 
type CadastroProps = {
    onCadastro: (novoUsuario: Usuario) => void;
    onVoltarParaLogin: () => void;
};
 
function Cadastro({
    onCadastro,
    onVoltarParaLogin,
}: CadastroProps): React.JSX.Element {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
 
    // Mensagens de feedback visual para o usuário
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
 
    const validarFormulario = (): boolean => {
        if(!nome.trim() || !email.trim() || !senha.trim()) {
            setErro('Preencha todos os campos');
            return false;
        }
 
        if(!email.includes('@')){
            setErro('Email deve conter @');
            return false;
        }
        if(senha.length < 6){
            setErro('A senha deve conter pelo menos 6 caracteres');
            return false;
        }
        return true;
};
 
    const handleCadastrar = () => {
        setErro('');
        setSucesso('');
   
        if(!validarFormulario()){
            return;
        }
        onCadastro({ nome: nome.trim(), email: email.trim(), senha }); //Senha sem trim pq não pode ter espaços
        setSucesso('Cadastro realizado com sucesso! Você pode fazer login agora.');
 
        // Pequeno ataso para mostrar a mensagem de sucesso antes de voltar para o login
        setTimeout(() => {
            onVoltarParaLogin();
        }, 900);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Cadastro</Text>
            <Text style={styles.subTitulo}>Crie sua conta para acessar o app</Text>
 
            <CustomInput
                label="Nome"
                value={nome}
                onChangeText={setNome}
                placeholder="Digite seu nome"
            />
            <CustomInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="Digite seu email"
            />
            <CustomInput
                label="Senha"
                value={senha}
                onChangeText={setSenha}
                placeholder="Digite sua senha"
                secureTextEntry
            />
            {erro ? <Text style={styles.erro}>{erro}</Text> : null}
            {sucesso ? <Text style={styles.sucesso}>{sucesso}</Text> : null}
 
            <Pressable style={styles.botao} onPress={handleCadastrar}>
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </Pressable>
 
            <Pressable onPress={onVoltarParaLogin}>
                <Text style={styles.link}>Já tem uma conta? Voltar para login</Text>
            </Pressable>
        </View>
 
 
    );
}
 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    titulo: {
        color: '#fff',
        fontSize: 30,
        fontWeight: '700',
    
    },
    subTitulo: {
        color: '#94a3b8',
    },
    erro: {
        color: '#ef4444',
        marginBottom: 16,
        textAlign: 'center',
    },
    sucesso:{
        color: '#22c55e',
        marginBottom: 10,
        textAlign: 'center',
        fontWeight: '600',
    },
    botao: {
       marginTop: 8,
       backgroundColor: '#6366f1',
       borderRadius: 12,
       paddingVertical: 14,
       alignItems: 'center',
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
    link: {
        marginTop: 16,
        color: '#c7d02fe',
        textAlign: 'center',
        fontWeight: '600',
    },
});

export default Cadastro;