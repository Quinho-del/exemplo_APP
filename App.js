import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
  import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert
  } from 'react-native';

  export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const handleLogin = () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    // Aqui você pode adicionar a lógica de autenticação
    Alert.alert('Sucesso', `Login realizado com: ${email}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.loginBox}>
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.subtitle}>Faça login para continuar</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="seu@email.com"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
          
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="**********"
          placeholderTextColor="#999"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
      </TouchableOpacity>

      <TouchableOpacity
      style={styles.loginButton} 
      onPress={handleLogin}
      activeOpacity={0.8}

      >
        <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>
        <View style={styles.singupContainer}>
          <Text style={styles.singupText}>Não tem uma conta?</Text>
          <TouchableOpacity>
            <Text style={styles.singupLink}>Cadastre-se</Text>
          </TouchableOpacity>
          </View>
          </View>
        </View>
  );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#0e0b0b',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
    },

    loginBox: {
      width: '100%',
      maxWidth: 400,
      backgroundColor: '#1c1c1c',
      borderRadius: 10,
      padding: 20,
      alignItems: 'center',
    },

    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: 8,
    },

    subtitle: {
      fontSize: 16,
      color: '#999',
      marginBottom: 20,
      textAlign: 'center',
    },

    inputContainer: {
      marginBottom: 20,
    },

    label: {
      fontSize: 14,
      color: '#999',
      marginBottom: 5,
      fontWeight: 600,
    },

    input: {
      backgroundColor: '#2c2c2c',
      borderRadius: 10,
      padding: 15,
      color: '#fff',
      borderWidth: 1,
      borderColor: '#4a059f',
    },

    forgotPassword: {
      color: '#ee1010',
      marginBottom: 25,
      fontSize: 14,
      textAlign: 'right',
      fontWeight: 600,
    },

    loginButton: {
      backgroundColor: '#df0c0c',
      borderRadius: 10,
      padding: 16,
      alignItems: 'center',
      marginBottom: 20,
      shadowColor: '#fb0808',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
    },

    loginButtonText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold',
    },

    singupContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },

    singupText: {
      color: '#999',
      marginRight: 5,
      fontSize: 14,
    },

    singupLink: {
      color: '#df0c0c',
      fontSize: 14,
      fontWeight: 'bold',
    },
  });