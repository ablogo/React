import { colors } from '@/styles/colors';
import { StyleSheet, View, Pressable, Text, GestureResponderEvent, ViewStyle, StyleProp } from 'react-native';

type Props = {
  text: string,
  onPress: (event: GestureResponderEvent) => void,
  disabled: boolean,
  style?: StyleProp<ViewStyle>
};

export default function Button(props: Props) {
  return (
      <Pressable style={styles.button}
        {...props}
      >
        <Text style={styles.text}>
          {props.text}
        </Text>
      </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: colors.primary,
    marginVertical: 10,
    paddingVertical: 2,
    alignContent: 'center'
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
    lineHeight: 26,
    alignSelf: 'center'
  },
});
