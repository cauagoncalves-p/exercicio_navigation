import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
export default () =>{
    const navigation = useNavigation();
    return(
        <View style={style.container}>
            <View style={{width:"80%"}}>
                <View style={style.viewTitle}>
                    <Text style={style.titleMain}>SIGN UP</Text>
                </View>

                <View style={style.viewbox}>
                    <View style={style.boxEmail}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Name</Text>
                        <TextInput placeholder="Your fristy name" style={{fontFamily:"sans-serif-condensed", color:"#000", fontWeight:"bold"}}/>
                        <View style={style.hr}/>
                    </View>

                    <View style={style.boxEmail}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Surname</Text>
                        <TextInput placeholder="Your middle name" style={{fontFamily:"sans-serif-condensed", color:"#000", fontWeight:"bold"}}/>
                        <View style={style.hr}/>
                    </View>

                    <View style={style.boxEmail}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Email</Text>
                        <TextInput placeholder="Your email address" style={{fontFamily:"sans-serif-condensed", color:"#000", fontWeight:"bold"}}/>
                        <View style={style.hr}/>
                    </View>

                    <View style={{marginTop:20}}>
                        <Text style={{color:"#f9596d", fontWeight:"800"}}>Password</Text>
                        <TextInput placeholder="Your Password" style={{fontFamily:"sans-serif-condensed", color:"#000", fontWeight:"bold"}}/>
                        <View style={style.hr}/>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={style.bottom}><Text style={style.bottomTxT}>Sign in</Text></TouchableOpacity>

                    <Text style={style.TXToutherLogin}>Or use a of your socias profiles</Text>

                    <View style={style.viewOptionsLogin}>
                        <Text style={{color:"#ccc", fontWeight:"700", fontSize:15}}>Forgot your password?</Text>
                        <Text style={{color:"#f9596d", fontWeight:"700", fontSize:15}}>Sign Up</Text>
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
        fontWeight:"500"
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
