import React from 'react'
import { TextInput, View, StyleSheet, Text, StyleProp, ReturnKeyTypeOptions, TextStyle } from 'react-native'
import theme from '@/styles/theme'
import { colors } from '@/styles/colors'

type Props = {
  text?: string,
  value: string,
  placeholder: string,
  returnKeyType?: ReturnKeyTypeOptions,
  error?: string,
  description?: string,
  disabled?: boolean,
  style?: StyleProp<TextStyle>,
  autoCapitalize?: string,
  textContentType?: string,
  keyboardType?: string,
  secureTextEntry?: boolean,
  onChangeText: (text: string) => void
};

export const TextIn = (props: Props) => {
  return (
    <View style={styles.container}>
      <TextInput
        onChangeText={props.onChangeText}
        value={props.value}
        placeholder={props.placeholder}
        style={props.style ? props.style : styles.input}
        returnKeyType={props.returnKeyType}
        selectionColor={colors.primary}
        secureTextEntry={props.secureTextEntry ? true : false}
      />
      {props.description ?
        <Text style={styles.description}>{props.description}</Text> : null
      }
      {props.error ?
        <Text style={styles.error}>{props.error}</Text> : null
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 1,
    paddingHorizontal: 10
  },
  description: {
    fontSize: 13,
    color: colors.secondary,
    paddingTop: 8,
  },
  error: {
    fontSize: 13,
    color: colors.error,
    paddingTop: 8,
  },
});