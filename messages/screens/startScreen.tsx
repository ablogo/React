import React from 'react'
import { useRouter } from 'expo-router'

import Background from '../components/background'
import Logo from '../components/logo'
import Header from '../components/header'
import Button from '../components/button'
import Paragraph from '../components/paragraph'

export default function StartScreen() {
  const router = useRouter();
  return (
    <Background>
      <Logo />
      <Header text='Whisper chat' ></Header>
      <Paragraph text='The easiest way to start with your amazing application.'>
      </Paragraph>
      <Button
        text='Login' disabled={false}
        onPress={() => router.navigate('/(auth)/login')}
      />
      <Button
        text='Sign Up' disabled={false}
        onPress={() => router.navigate('/(auth)/sign-up')}
      />
    </Background>
  )
}