import React, { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid={true}

        bounces={false}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={60}
        resetScrollToCoords={{ x: 0, y: 0 }}
        >

            { children }

        </KeyboardAwareScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContent:{
        flexGrow: 1,
        justifyContent: "center",
        padding: 20
    },
    container:{
        flex: 1,
        backgroundColor: "#FFF",
        padding: 2
    }
})