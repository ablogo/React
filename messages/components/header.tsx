import React from 'react'
import { Text, StyleSheet } from 'react-native'
import { colors } from '../styles/colors'

type Props = {
  text: string;
};

export default function Header(props: Props) {
  return <Text style={styles.header}>{ props.text }</Text>
}

const styles = StyleSheet.create({
  header: {
    fontSize: 21,
    color: colors.primary,
    fontWeight: 'bold',
    paddingVertical: 12,
  },
})