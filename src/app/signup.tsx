import { AuthLayout } from "@/components/AuthLayout"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Link } from "expo-router"
import { useRef, useState } from "react"
import { Alert, Image, StyleSheet, Text, TextInput, View } from "react-native"

export default function SignUpScreen(){
    const emailRef = useRef<TextInput>(null)
    const passwordRef = useRef<TextInput>(null)
    const confPasswordRef = useRef<TextInput>(null)

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confPassword, setConfPassword] = useState("")

    function handleSignUp(){
        if(!email.trim() || !password.trim())
            return Alert.alert("Erro", "Campos não preenchidos.")

        if(password != confPassword)
            return Alert.alert("Erro","Senhas não estão iguais.")

        Alert.alert(`Cadastrou com ${email}`, "Cadastro feito com sucesso!")
    }

    return (
        <AuthLayout>
            <Image
                source={require("@/assets/signup.webp")}
                style={styles.illustration}
            />

            <Text style={styles.title}>Cadastre-se</Text>
            <Text style={styles.subtitle}>Crie sua conta com e-mail e senha.</Text>

            <View style={styles.form}>
                <Input 
                    placeholder="Nome"
                    onChangeText={setName}
                    
                    returnKeyType="next"
                    submitBehavior="submit"
                    onSubmitEditing={ () => emailRef.current?.focus() }
                />

                <Input 
                    ref={emailRef}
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

                    returnKeyType="next"
                    submitBehavior="submit"
                    onSubmitEditing={ () => confPasswordRef.current?.focus() }
                />

                <Input
                    ref={confPasswordRef}
                    placeholder="Confirmar senha"
                    isPassword
                    secureTextEntry
                    onChangeText={setConfPassword}
                    
                    returnKeyType="done"
                    onSubmitEditing={handleSignUp}
                />

                <Button label="Entrar" onPress={handleSignUp}/>

                <Text style={styles.footerText}>
                    Já tem uma conta?{" "}
                    <Link href="/" style={styles.footerLink}>
                        Entre aqui.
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