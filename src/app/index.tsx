import { Button } from "@/components/button"
import { Input } from "@/components/input"
import { Link } from "expo-router"
import { useState } from "react"
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native"

export default function Index(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleSignIn(){
        if(!email.trim() || !password.trim())
            return Alert.alert("Erro", "Campos não preenchidos.")

        Alert.alert("Entrar", "Login feito com sucesso!")
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, }} behavior={Platform.select({ ios: "padding", android: "height"})}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/password.jpg")}
                        style={styles.illustration}
                    />

                    <Text style={styles.title}>Entrar</Text>
                    <Text style={styles.subtitle}>Acesse sua conta com e-mail e senha.</Text>

                    <View style={styles.form}>
                        <Input placeholder="E-mail" keyboardType="email-address" onChangeText={setEmail}/>
                        <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
                    </View>

                    <Button label="Entrar" onPress={handleSignIn}/>
                    
                    <Text style={styles.footerText}>Não tem uma conta?
                        {" "}
                        <Link href="/signup" style={styles.footerLink}>
                            Cadastre-se aqui.
                        </Link>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#FDFDFD",
        padding: 32
    },
    illustration:{
        width: "100%",
        height: 330,
        resizeMode: "contain",
        marginTop: 62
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
        color: "#032AD7",
        fontWeight: 700
    }
})