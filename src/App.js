import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Login from "./components/Login";
import Cadastro from "./components/Cadastro";
import Splash from "./components/Splash";
import EsquecerSenha from "./components/EsquecerSenha";
import EnviarEmailTrocaSenha from "./components/EnviarEmailTrocaSenha";
import Main from "./components/Main";
const Stack = createNativeStackNavigator();
export default () =>{
    return(
        <SafeAreaView style={style.container}>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen name="Login" component={Login}></Stack.Screen>
                    <Stack.Screen name="Main" component={Main}></Stack.Screen>
                    <Stack.Screen name="EnviarEmailTrocaSenha" options={{title:"Confirm email to receive the code "}} component={EnviarEmailTrocaSenha}></Stack.Screen>
                    <Stack.Screen name="EsquecerSenha" options={{title:"Send code for Change Password"}} component={EsquecerSenha}></Stack.Screen>
                    <Stack.Screen name="Splash" component={Splash}  options={{headerShown:false}}></Stack.Screen>
                    <Stack.Screen name="Cadastro" options={{title:"Register"}} component={Cadastro}></Stack.Screen>
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    )
}

const style = StyleSheet.create({
    container:{
        flex:1
    }
})