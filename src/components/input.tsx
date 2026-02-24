import { Feather } from '@expo/vector-icons';
import React, { forwardRef, useState } from "react";
import { StyleSheet, TextInput, TextInputProps, TouchableOpacity, View } from "react-native";

interface InputProps extends TextInputProps{
    isPassword?: boolean
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ isPassword, secureTextEntry, ...rest }, ref) => {
    
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    const finalSecureTextEntry = isPassword ? !isPasswordVisible : secureTextEntry

    return (
        <View style={styles.container}>
            <TextInput
                ref={ref}
                style={[styles.input, isPassword && styles.inputWithIcon]}
                placeholderTextColor="#999"
                secureTextEntry={finalSecureTextEntry}
                {...rest}
            />

            {isPassword && (
                <TouchableOpacity
                    style={styles.iconContainer}
                    onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    activeOpacity={0.7}
                    hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
                >
                    <Feather
                        name={isPasswordVisible ? 'eye' : 'eye-off'}
                        size={20}
                        color="#999"
                    />
                </TouchableOpacity>
            )}
        </View>
    );
  }
);

const styles = StyleSheet.create({
    container:{
        justifyContent: "center"
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 8,
        paddingHorizontal: 16,
        backgroundColor: '#FFF',
        fontSize: 16,
    },
    inputWithIcon: {
        paddingRight: 50,
    },
    iconContainer: {
        position: "absolute",
        right: 15,
    }
})