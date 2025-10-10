import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";

export default ()=>{
    const navigation = useNavigation();
    return(
        <View style={style.container}>
            <Text style={style.title}>Redefinição de senha</Text>

            <View style={style.viewBox}>
                <Image source={require("../assets/logo_EsquecerSenha/check.png")} style={{width:30, height:30}}/>
                <Text style={style.viewBoxTitle}>Um código foi enviado para o endereço de email informado para finalizar o cadastro</Text>
            </View>

            <Text style={{textAlign:"center"}}>Por favor, insira no campo abaixo o de ativação que você recebeu por email e redefina uma nova senha</Text>

            <TextInput style={style.textInput}placeholder="Code"/>
            <TextInput style={style.textInput}placeholder="New password"/>
            <TextInput style={style.textInput}placeholder="Repeat your password"/>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={style.button}><Text style={style.buttonTxT}>Redefinir</Text></TouchableOpacity>
        </View>
    )
}


const style = StyleSheet.create({
    container:{
        flex:1, 
        alignItems:"center",
        padding:30,
        gap:30,
        backgroundColor:"white",
    },
    title:{
        fontSize:20,
        fontWeight:800,
        color:"#f9596d"
    }, 
    viewBox:{
        backgroundColor:"#fcfcfcff",
        padding:30,
        flexDirection:"row",
        alignItems:"center",
        gap:20,
        width:"100%",
        borderColor:"#000",
        borderWidth:1
    },
    viewBoxTitle:{
       width:"90%",
       color:"#ccc", 
       fontWeight:600
    },
    textInput:{
        width:"100%",
        backgroundColor:"#ecebebff",
    },
    button:{
        width:"80%",
        backgroundColor:"#f9596d",
        padding:10,
        borderRadius:5
    },
    buttonTxT:{
        fontSize:20, 
        fontWeight:600, 
        color:"white", 
        textAlign:"center"
    }
})