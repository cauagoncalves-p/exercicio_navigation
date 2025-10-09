import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ProgressBar} from "react-native-paper";


export default () =>{
    const navigation = useNavigation()
    useEffect(() =>{
    const timer = setTimeout(() =>{
        navigation.navigate('Login')
    },2000)

    return () => clearTimeout(timer)
}, [navigation])

    return(
        <View style={styles.container}>
            <Image source={require("../assets/logo_splash/splash.png")} style={styles.img}/>
            <ProgressBar progress={0.5} color={"#4e7a9e"} indeterminate style={styles.ProgressBar}/>
            <Text style={styles.txtxLoading}>Loading...</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1, 
        alignItems:"center", 
        justifyContent:"center"
    },
    img:{
        width:300,
        height:300
    }, 
    ProgressBar:{
        width:250,
        height:15
    },
    txtxLoading:{
        fontSize:30,
        marginTop:20, 
        fontWeight:800
    }
})