import React from 'react'
import { StyleSheet, Text } from 'react-native'

type Props = {
  text: string;
};

const Paragraph = (props: Props) => {
  return <Text style={styles.text}>{props.text}</Text>
}

const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 12,
  },
})

export default Paragraph;