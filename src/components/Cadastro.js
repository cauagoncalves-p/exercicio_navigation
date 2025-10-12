import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { TextInput } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
export default () =>{
    const navigation = useNavigation();
    const [Password, setPassword] = React.useState(false)
    const [ConfirmPass, setConfirmPass] = React.useState(false)

    const [check, setCheck] = React.useState(false)
    return(
        <View style={style.container}>
            <View style={{width:"80%"}}>
                <View style={style.viewTitle}>
                    <Text style={style.titleMain}>SIGN UP</Text>
                </View>

                <View style={style.viewbox}>
                    <View>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Name</Text>
                         <TextInput placeholder="Your name" placeholderTextColor="#ccc" style={{backgroundColor:"white", paddingHorizontal:0}}/>
                        <View style={style.hr}/>
                    </View>

                    <View>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Surname</Text>
                         <TextInput placeholder="Your Surname" placeholderTextColor="#ccc" style={{backgroundColor:"white", paddingHorizontal:0}}/>
                        <View style={style.hr}/>
                    </View>

                    <View>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Email</Text>
                         <TextInput placeholder="Your email-address" placeholderTextColor="#ccc"  right={<TextInput.Icon icon={"email"}/>} style={{backgroundColor:"white", paddingHorizontal:0}}/>
                        <View style={style.hr}/>
                    </View>

                    <View>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Password</Text>
                            <TextInput placeholder="Your Password" placeholderTextColor="#ccc" secureTextEntry={!Password} right={<TextInput.Icon icon={Password ? "eye-off": "eye"} onPress={() => setPassword(!Password)} />} style={{backgroundColor:"white", paddingHorizontal:0}}/>
                            <View style={style.hr}/>
                    </View>

                    <View>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Confirm your Password</Text>
                            <TextInput placeholder="Repeat your Password" placeholderTextColor="#ccc" secureTextEntry={!ConfirmPass} right={<TextInput.Icon icon={ConfirmPass ? "eye-off": "eye"} onPress={() => setConfirmPass(!ConfirmPass)} />} style={{backgroundColor:"white", paddingHorizontal:0}}/>
                            <View style={style.hr}/>
                    </View>
                    <View style={{flexDirection:"row", alignItems:"center", gap:10}}>
                        <TouchableOpacity onPress={() => setCheck(!check)}
                         style={{backgroundColor: check ? "#f9596d" : "white",borderColor: check ? "#f9596d" : "#000", borderWidth:1, padding:1, borderRadius:4}}><Image  source={ check ? require("../assets/logo_login/check.png") : require("../assets/logo_login/check_black.png")} style={{width:15, height:15}}/></TouchableOpacity>
                        <Text>I agree to the <Text style={{color:"#f9596d", fontWeight:"800"}}>Terms of Service</Text> and<Text style={{color:"#f9596d", fontWeight:"800"}}> Privacy policy</Text></Text>
                    </View>
      
                    <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={style.bottom}><Text style={style.bottomTxT}>Continue</Text></TouchableOpacity>

                    <Text style={style.TXToutherLogin}>Have an account<Text onPress={() => navigation.navigate('Login')} style={{color:"#f9596d", cursor:"pointer"}}>  Sign In</Text></Text>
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
        gap:20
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
        fontWeight:"500"
    },
})
