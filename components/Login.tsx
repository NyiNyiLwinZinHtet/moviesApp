import { Text, View, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { router } from 'expo-router';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f6f6f6' }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#843ef5ff', marginBottom: 32, alignSelf: 'center' }}>
        Welcome
      </Text>
      <View style={{ marginBottom: 20 }}>
        <Text style={{ marginBottom: 6, color: '#333', fontWeight: '600' }}>Email</Text>
        <TextInput
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={{
            height: 48,
            backgroundColor: '#fff',
            borderRadius: 8,
            paddingHorizontal: 16,
            borderWidth: 1,
            borderColor: '#e0e0e0',
            fontSize: 16,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}
        />
      </View>
      <View style={{ marginBottom: 12 }}>
        <Text style={{ marginBottom: 6, color: '#333', fontWeight: '600' }}>Password</Text>
        <TextInput
          placeholder="Enter your password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{
            height: 48,
            backgroundColor: '#fff',
            borderRadius: 8,
            paddingHorizontal: 16,
            borderWidth: 1,
            borderColor: '#e0e0e0',
            fontSize: 16,
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}
        />
      </View>
      <TouchableOpacity
        style={{
          backgroundColor: '#843ef5ff',
          paddingVertical: 16,
          borderRadius: 8,
          alignItems: 'center',
          marginTop: 16,
          shadowColor: '#843ef5ff',
          shadowOpacity: 0.2,
          shadowRadius: 8,
          elevation: 3,
        }}
        activeOpacity={0.85}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity
  style={{ marginTop: 28, alignItems: 'center' }}
  onPress={() => router.push('/register')}
>
  <Text style={{ color: '#843ef5ff', textDecorationLine: 'underline', fontSize: 16 }}>
    Do not have an account? Register
  </Text>
</TouchableOpacity>
    </View>
  );
};

export default Login;