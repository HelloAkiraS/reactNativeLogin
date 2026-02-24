import { AuthLayout } from "@/components/AuthLayout"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Link } from "expo-router"
import { useRef, useState } from "react"
import { Alert, Image, StyleSheet, Text, TextInput, View } from "react-native"

export default function LoginScreen(){
    const passwordRef = useRef<TextInput>(null)

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSignIn(){
        if(!email.trim() || !password.trim())
            return Alert.alert("Erro", "Campos não preenchidos.")

        Alert.alert(`Entrou com ${email}`, "Login feito com sucesso!")
    }

    return (
        <AuthLayout>
            <Image
                source={require("@/assets/login.webp")}
                style={styles.illustration}
            />

            <Text style={styles.title}>Entrar</Text>
            <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha.</Text>

            <View style={styles.form}>
                <Input 
                    placeholder="E-mail" 
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onChangeText={setEmail}
                    
                    returnKeyType="next"
                    submitBehavior="submit"
                    onSubmitEditing={ () => passwordRef.current?.focus() }
                />
                
                <Input 
                    ref={passwordRef}
                    placeholder="Senha"
                    isPassword
                    secureTextEntry 
                    onChangeText={setPassword}

                    returnKeyType="done"
                    onSubmitEditing={handleSignIn}
                />

                <Button label="Entrar" onPress={handleSignIn}/>

                <Text style={styles.footerText}>
                    Não tem uma conta?{" "}
                    <Link href="/SignUp" style={styles.footerLink}>
                        Cadastre-se aqui.
                    </Link>
                </Text>
            </View>
        </AuthLayout>
    )
}

const styles = StyleSheet.create({
    illustration:{
        width: "100%",
        height: 300,
        resizeMode: "contain"
    },
    title:{
        fontSize: 32,
        fontWeight: 900
    },
    subtitle:{
        fontSize: 16
    },
    form:{
        marginTop: 24,
        gap: 12
    },
    footerText:{
        textAlign: "center",
        color: "#585860"
    },
    footerLink:{
        color: "#9849C1",
        fontWeight: 700
    }
})