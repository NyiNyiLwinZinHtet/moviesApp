import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const register = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#181A20', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ color: '#fff', fontSize: 32, fontWeight: 'bold', marginBottom: 32 }}>Create Account</Text>
      <View style={{ width: '100%', marginBottom: 16 }}>
        <Text style={{ color: '#aaa', marginBottom: 8 }}>Email</Text>
        <View style={{ backgroundColor: '#23252B', borderRadius: 8, paddingHorizontal: 16 }}>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#666"
            style={{ color: '#fff', height: 48 }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>
      <View style={{ width: '100%', marginBottom: 16 }}>
        <Text style={{ color: '#aaa', marginBottom: 8 }}>Password</Text>
        <View style={{ backgroundColor: '#23252B', borderRadius: 8, paddingHorizontal: 16 }}>
          <TextInput
            placeholder="Enter your password"
            placeholderTextColor="#666"
            style={{ color: '#fff', height: 48 }}
            secureTextEntry
          />
        </View>
      </View>
      <View style={{ width: '100%', marginBottom: 24 }}>
        <Text style={{ color: '#aaa', marginBottom: 8 }}>Confirm Password</Text>
        <View style={{ backgroundColor: '#23252B', borderRadius: 8, paddingHorizontal: 16 }}>
          <TextInput
            placeholder="Confirm your password"
            placeholderTextColor="#666"
            style={{ color: '#fff', height: 48 }}
            secureTextEntry
          />
        </View>
      </View>
      <View style={{ width: '100%', marginBottom: 16 }}>
        <TouchableOpacity style={{ backgroundColor: '#843ef5ff', borderRadius: 8, paddingVertical: 14, alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>Register</Text>
        </TouchableOpacity>
      </View>
      <Text style={{ color: '#aaa', marginTop: 16 }}>
        Already have an account? <TouchableOpacity onPress={() => { router.push('/profile') }}>
          <Text style={{ color: '#843ef5ff', fontWeight: 'bold' }}>Login</Text>
         </TouchableOpacity>
      </Text>
      
    </View>
  )
}

export default register