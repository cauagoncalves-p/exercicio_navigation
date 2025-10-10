import React from "react";
import { useNavigation } from "@react-navigation/native";
import {StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {TextInput } from "react-native-paper";

export default ()=>{
    const navigation = useNavigation();
    return(
        <View style={style.container}>
            <Text style={style.title}>Redefinição de senha</Text>

            <Text style={{textAlign:"center"}}>Digite o seu e-mail no campo abaixo para lhe enviarmos uma nova senha.</Text>

            <TextInput style={style.textInput} right={<TextInput.Icon icon={"email"}/>} placeholder="Your email address"/>

            <TouchableOpacity onPress={() => navigation.navigate('EsquecerSenha')} style={style.button}><Text style={style.buttonTxT}>Redefinir Senha</Text></TouchableOpacity>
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