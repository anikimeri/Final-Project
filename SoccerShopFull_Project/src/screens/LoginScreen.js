
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>⚽ SoccerShop</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#aaa" />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#aaa" secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Home')}>
        <Text style={styles.text}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:20, backgroundColor:'#0b132b' },
  logo:{ color:'#fff', fontSize:30, fontWeight:'bold', textAlign:'center', marginBottom:30 },
  input:{ backgroundColor:'#1c2541', color:'#fff', padding:12, borderRadius:8, marginBottom:10 },
  button:{ backgroundColor:'#e63946', padding:15, borderRadius:10 },
  text:{ color:'#fff', textAlign:'center', fontWeight:'bold' }
});
