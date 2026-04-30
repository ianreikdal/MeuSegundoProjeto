        import React from "react";
        import { StyleSheet, Text, TextInput, View } from "react-native";
        
        type CustomInputProps = {
            label: string;
            value: string;
            onChangeText: (texto: string) => void;
            placeholder: string;
            secureTextEntry?: boolean;
        };
        
        // Componetização: criamos um input reutilizavel para evitar repetir layout e estilo.
        // As informções que mudam (label, valor, placeholder, etc.) chegam via props.
        function CustomInput ({
            label,
            value,
            onChangeText,
            placeholder,
            secureTextEntry = false,
        }: CustomInputProps): React.JSX.Element {
            return (
                <View style={styles.container}>
                    <Text style={styles.label}>{label}</Text>
                    <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor='#647488'
                    secureTextEntry={secureTextEntry}
                    autoCapitalize="none"
                    />
                </View>
            );
        }
        const styles = StyleSheet.create({
            container: {
                width: '100%',
                marginBottom: 12,
            },
            label: {
                color: '#e2e8f0',
                fontSize: 14,
                fontWeight: '600',
                marginBottom: 6,
            },
            input: {
                backgroundColor: '#ffff',
                borderRadius: 12,
                paddingHorizontal: 14,
                paddingVertical: 12,
                fontSize: 16,
                color: '#0f172a',
            },
        });
        
        export default CustomInput;