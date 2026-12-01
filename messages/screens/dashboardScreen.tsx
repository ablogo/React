import React from 'react'
import { useRouter } from 'expo-router'

import Background from '../components/background'
import Logo from '../components/logo'
import Header from '../components/header'
import Paragraph from '../components/paragraph'
import Button from '../components/button'
import BackButton from '@/components/backButton'

export default function Dashboard() {
    const router = useRouter();
    
    return (
    <Background>
      <BackButton onPress={router.back} />
      <Logo />
      <Header text='Let’s start'></Header>
      <Paragraph text='Your amazing app starts here. Open you favorite code editor and start
        editing this project.'>
      </Paragraph>
      <Button
        text='Chat'
        onPress={() => router.navigate('/chat') }
        disabled={false} >
      </Button>
    </Background>
  )
}