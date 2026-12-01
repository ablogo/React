import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { Text, TextInput, StyleSheet } from 'react-native'

import Background from '../components/background'
import BackButton from '../components/backButton'
import Logo from '../components/logo'
import Header from '../components/header'
import Button from '../components/button'
//import { emailValidator } from '../helpers/emailValidator'

export default function ResetPasswordScreen() {
    const router = useRouter();
    const [email, setEmail] = useState({ value: '', error: '' });
    
    const sendResetPasswordEmail = () => {
        const emailError = false //emailValidator(email.value);
        
        if (emailError) {
            setEmail({ ...email, error: emailError });
            return;
        }
        router.navigate('/(auth)/login');
    }
    
    return (
    <Background>
      <BackButton onPress={router.back} />
      <Logo />
      <Header text='Restore Password'></Header>
      <TextInput
        placeholder="Email address"
        returnKeyType="done"
        value={email.value}
        onChangeText={(text) => setEmail({ value: text, error: '' })}
        autoCapitalize="none"
        textContentType="emailAddress"
        keyboardType="email-address"
        //description="You will receive email with password reset link."
      />
      <Button
        text='Send Instructions'
        onPress={sendResetPasswordEmail}
        style={{ marginTop: 16 }}
        disabled={false}>
      </Button>
    </Background>
  )
}