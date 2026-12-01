import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native'

import Background from '../components/background'
import { TextIn as TextInput } from '@/components/textInput'
import Logo from '../components/logo'
import Header from '../components/header'
import Button from '../components/button'
import BackButton from '../components/backButton'
import theme from '@/styles/theme'
import { colors } from '@/styles/colors'
import { emailValidator, passwordValidator } from '@/utils/validators'

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error_email, setErrorEmail] = useState('');
  const [error_password, setErrorPassword] = useState('');
  const [re_password, setRePassword] = useState('');

  const onSignUpPressed = async () => {
    try {
      let nameError = name;
      let [e1, e2] = emailValidator(email);
      let [p1, p2] = passwordValidator(password, re_password, false);

      setErrorEmail('');
      setErrorPassword('');

      if (!e1 || !p1) {
        setErrorEmail(e2);
        setErrorPassword(p2);
        return;
      }

      const response = await fetch("http://127.0.0.1:8000/auth/sign-up", {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      alert(response.ok);

      if (!response.ok) {
        console.error(response.status + ' ' + response.statusText);
        return false;
      }

      const data = response.json();
      alert('api: ' + data);

      router.navigate('/(auth)/login');

    }
    catch (error) {
      alert('Sign up failed. Please try again.');
    }
  }

  return (
    <Background>
      <BackButton onPress={router.back} />
      <Logo />
      <Header text='Create Account'></Header>
      <TextInput
        placeholder="Name"
        returnKeyType="next"
        value={name}
        onChangeText={(text) => setName(text)}
      />
      <TextInput
        placeholder="Email"
        returnKeyType="next"
        value={email}
        onChangeText={(text) => setEmail(text)}
        autoCapitalize="none"
        textContentType="emailAddress"
        keyboardType="email-address"
        error={error_email}
      />
      <TextInput
        placeholder="Password"
        returnKeyType="done"
        value={password}
        onChangeText={(text) => setPassword(text)}
        error={error_password}
        secureTextEntry={true}
      />
      <TextInput
        placeholder="Confirm password"
        value={re_password}
        onChangeText={(text) => setRePassword(text)}
        secureTextEntry={true}
      />
      <Button
        text="Sign Up"
        onPress={onSignUpPressed}
        disabled={false}>
      </Button>
      <View style={styles.row}>
        <Text>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.navigate('/(auth)/login')}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: 4
  },
  link: {
    fontWeight: 'bold',
    color: colors.primary
  },
});