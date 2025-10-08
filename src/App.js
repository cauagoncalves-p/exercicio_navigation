import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import Login from "./components/Login";
import Cadastro from "./components/Cadastro";
const Stack = createNativeStackNavigator();
export default () =>{
    return(
        <SafeAreaView style={style.container}>
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen name="Login" component={Login}></Stack.Screen>
                    <Stack.Screen name="Cadastro" component={Cadastro}></Stack.Screen>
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