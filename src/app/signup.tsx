import { Button } from "@/components/button"
import { Input } from "@/components/input"
import { Link } from "expo-router"
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native"

export default function SignUp(){

    return (
        <KeyboardAvoidingView style={{ flex: 1, }} behavior={Platform.select({ ios: "padding", android: "height"})}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <Image
                        source={require("@/assets/login.jpg")}
                        style={styles.illustration}
                    />

                    <Text style={styles.title}>Cadastre-se</Text>
                    <Text style={styles.subtitle}>Faça sua conta já!</Text>

                    <View style={styles.form}>
                        <Input placeholder="Nome" />
                        <Input placeholder="E-mail" keyboardType="email-address"/>
                        <Input placeholder="Senha" secureTextEntry/>
                        <Input placeholder="Confirmar Senha" secureTextEntry/>
                    </View>

                    <Button label="Cadastrar" />
                    
                    <Text style={styles.footerText}>Já tem uma conta?
                        {" "}
                        <Link href="/" style={styles.footerLink}>
                            Entre aqui.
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