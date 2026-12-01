import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native'

import Background from '../components/background'
import Logo from '../components/logo'
import Header from '../components/header'
import Button from '../components/button'
import BackButton from '@/components/backButton'
import theme from '@/styles/theme'
import { colors } from '@/styles/colors'
import { useSession } from '@/hooks/authContext'
import { TextIn as TextInput } from '@/components/textInput'
import { emailValidator, passwordValidator } from '@/utils/validators'

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error_email, setErrorEmail] = useState('');
  const [error_password, setErrorPassword] = useState('');
  const [error_login, setErrorLogin] = useState('')
  const [isDisabled, setIsDisabled] = useState(false);
  const { session, signIn } = useSession();

  const onLoginPressed = async () => {
    setIsDisabled(true);
    const [e1, e2] = emailValidator(email);
    const [p1, p2] = passwordValidator(password, '');

    setErrorEmail('');
    setErrorPassword('');
    setErrorLogin('');

    if (!e1 || !p1) {
      setErrorEmail(e2);
      setErrorPassword(p2);
      setIsDisabled(false);
      return;
    }

    let result = await signIn(email, password);
    console.log('login screen: ' + session);

    if (result) {
      router.navigate('/(app)/dashboard');
    }
    else {
      setErrorLogin('Login failed, check your user or password.')
      setIsDisabled(false);
    }
    
  }

  return (
    <Background>
      <BackButton onPress={router.back} />
      <Logo />
      <Header text='Welcome back.'></Header>
      <Text style={styles.error}>{error_login}</Text>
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
        secureTextEntry={true}
        error={error_password}
      />
      <View style={styles.forgotPassword}>
        <TouchableOpacity onPress={() => router.navigate('/(auth)/reset-password')}>
          <Text style={styles.forgot}>
            Forgot your password?
          </Text>
        </TouchableOpacity>
      </View>
      <Button text='Login' onPress={onLoginPressed} disabled={isDisabled}></Button>
      <View style={styles.row}>
        <Text>Don’t have an account? </Text>
        <TouchableOpacity onPress={() => router.replace('/(auth)/sign-up')}>
          <Text style={styles.link}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  forgotPassword: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    marginTop: 4,
  },
  forgot: {
    fontSize: 14,
    color: colors.secondary,
  },
  link: {
    fontWeight: 'bold',
    color: colors.primary,
  },
  error: {
    fontSize: 13,
    color: colors.error,
    paddingTop: 8,
    fontWeight: 'bold'
  },
});