import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Linking } from "react-native";
import { TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import  Icon  from "react-native-vector-icons/FontAwesome";
export default () =>{
    const navigation = useNavigation();
    const [Password, setPassword] = React.useState(false)
    return(
        <View style={style.container}>
            <View style={{width:"80%"}}>
                <View style={{justifyContent:"center", width:"100%", alignItems:"center", marginTop:50, gap:30}}>
                    <Image source={require("../assets/logo_login/anime.png")} style={{width:100, height:100}}/>
                    <Text style={{color:"#ccc", fontWeight:900, fontSize:20}}>APP MOBILE</Text>
                </View>
                <View style={style.viewTitle}>
                    <Text style={style.titleMain}>SIGN IN</Text>
                    <Text style={style.welcomeText}>Hi There! Nice to see you again </Text>
                </View>

                <View style={style.viewbox}>
                    <View style={style.boxEmail}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Email</Text>
                         <TextInput placeholder="Email" placeholderTextColor="#ccc"  right={<TextInput.Icon icon={"email"}/>} style={{backgroundColor:"white", paddingHorizontal:0}}/>
                        <View style={style.hr}/>
                    </View>

                    <View style={{marginTop:20}}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Password</Text>
                            <TextInput placeholder="Password" placeholderTextColor="#ccc" secureTextEntry={!Password} right={<TextInput.Icon icon={Password ? "eye-off": "eye"} onPress={() => setPassword(!Password)} />} style={{backgroundColor:"white", paddingHorizontal:0}}/>
                        <View style={style.hr}/>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Main')} style={style.bottom}><Text style={style.bottomTxT}>Sign in</Text></TouchableOpacity>

                    <Text style={style.TXToutherLogin}>Or use a of your socias profiles</Text>
                
                    <View style={style.viewButtonLogin}>
                        <TouchableOpacity onPress={()=> Linking.openURL('https://www.google.com')} style={style.bottomLoginGoogle}>
                            <Image source={require("../assets/logo_login/google.png")} style={{height:40, width:40}}/>
                            <Text style={{color:"black", fontWeight:"500"}}>Google</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={()=> Linking.openURL('https://www.linkedin.com/in/cau%C3%A3-gon%C3%A7alves-pereira/')} style={style.bottomLoginLinkedln}>
                            <Image source={require("../assets/logo_login/linkedin.png")} style={{height:40,width:40}}/>
                            <Text style={{color:"white", fontWeight:"500"}}>Linkedln</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={style.viewOptionsLogin}>
                        <Text onPress={() => navigation.navigate('EnviarEmailTrocaSenha')} style={{color:"#ccc", fontWeight:"700", fontSize:15, cursor:"pointer"}}>Forgot your password?</Text>
                        <Text onPress={() => navigation.navigate('Cadastro')} style={{color:"#f9596d", fontWeight:"700", fontSize:15, cursor:"pointer"}}>Sign Up</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"white",
        alignItems:"center",
    },
    viewTitle:{
        width:"100%",
        gap:10,
        marginTop:50
    },
    titleMain:{
        fontWeight:"700",
        fontSize:20
    },
    welcomeText:{
        color:"#b8b5b5ff",
        fontWeight:"600"
    },
    viewbox:{
        marginTop:20,
        width:"100%",
    },
    hr:{
        borderBottomColor:"#ccc", 
        borderWidth:0.5
    },
    TXToutherLogin:{
        color:"#ccc", 
        fontWeight:"600", 
        textAlign:"center", 
        fontSize:15, 
        marginTop:25
    },
    viewButtonLogin:{
        flexDirection:"row",
        marginTop:30,
        justifyContent:"space-between",
    },
    bottom:{
        backgroundColor:"#f9596d",
        borderRadius:5,
        padding:10,
        marginTop:20,
        elevation:5
    }, 
    bottomTxT:{
        color:"white",
        fontSize:20, 
        textAlign:"center", 
        fontWeight:"500",
        cursor:"pointer"
    },
    viewOptionsLogin:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginTop:30
    },
    bottomLoginGoogle:{
        width:"45%",
        flexDirection:"row", 
        alignItems:"center", 
        gap:30, 
        backgroundColor:"white", 
        padding:5, 
        borderRadius:5,
        justifyContent:"center",
        borderWidth:1, 
        borderColor:"#CCC",
        elevation:2


    },
    bottomLoginLinkedln:{
        width:"45%",
        flexDirection:"row", 
        alignItems:"center", 
        gap:30, 
        backgroundColor:"#0A66C2", 
        padding:5, 
        borderRadius:5,
        justifyContent:"center",
        elevation:2
    }
})
