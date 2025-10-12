import React from "react";
import { Image, StyleSheet } from "react-native";
import { View, Text } from "react-native";
import { Searchbar, Avatar, Card} from "react-native-paper";


export default () =>{
    return(
        <View style={styles.container}>
            <View style={styles.viewSearch}>
                <Searchbar style={styles.search} placeholder="Search" />
                {/* <Avatar.Image size={50} source={require('../assets/logo_Main/user.jpg')}/> */}
            </View>
           
           <View>
                <View style={{position:"relative"}}>
                    <Text style={{color:"white", zIndex:1, position:"absolute", bottom:20, right:20, fontWeight:500, backgroundColor:"#000", padding:5, borderRadius:5}}>10 : 50</Text>
                    <Image source={require("../assets/logo_Main/thumb_BlueLock.jpg")} style={{width:"100%", height:250}}/>
                </View>
               <View style={{flexDirection:"row",gap:20, marginTop:20, alignItems:"center"}}>
                    <Avatar.Image size={40} source={require('../assets/logo_Main/user.jpg')}/>
                     <View>
                         <Text style={{fontWeight:"900", fontSize:18, flexWrap:"wrap",width:"70%"}}>O anime blue lock conquistou milhares de fãs pelo mundo todo.</Text>
                         <Text style={{fontWeight:"600", fontSize:12, color:"#ccc", width:"70%"}}>Blue Lock - 65 mil visualizações - Publicado a 5 dias </Text>
                    </View>
               </View>
           </View>

           <View>
                <View style={{position:"relative"}}>
                    <Text style={{color:"white", zIndex:1, position:"absolute", bottom:20, right:20, fontWeight:500, backgroundColor:"#000", padding:5, borderRadius:5}}>12 : 49</Text>
                    <Image source={require("../assets/logo_Main/thumb_Onepiece.jpeg")} style={{width:"100%", height:250}}/>
                </View>
               <View style={{flexDirection:"row",gap:20, marginTop:20, alignItems:"center"}}>
                    <Avatar.Image size={40} source={require('../assets/logo_Main/goku.jpg')}/>
                     <View>
                         <Text style={{fontWeight:"900", fontSize:18, flexWrap:"wrap",width:"70%"}}>O pirata Monkey D Luffy derrotou o youkou Kaido e conquistou o titulo de Imperador.</Text>
                         <Text style={{fontWeight:"600", fontSize:12, color:"#ccc", width:"70%"}}>One Piece- 146 mil visualizações - Publicado a 3 dias </Text>
                    </View>
               </View>
           </View>

           <View style={{flexDirection:"row", justifyContent:"space-around", backgroundColor:"#e7e7e7", alignItems:"center", padding:10}}>
                <View style={{alignItems:"center"}}>
                    <Image source={require("../assets/logo_Main/home.png")} style={{width:25, height:25}}/>
                    <Text style={{fontSize:15, fontWeight:400}}>Ínicio</Text>
                </View>

                <View style={{alignItems:"center"}}>
                    <Image source={require("../assets/logo_Main/shorts.png")} style={{width:25, height:25}}/>
                    <Text style={{fontSize:15, fontWeight:400}}>Shorts</Text>
                </View>

                <View style={{alignItems:"center"}}>
                    <Image source={require("../assets/logo_Main/play.png")} style={{width:25, height:25}}/>
                    <Text style={{fontSize:15, fontWeight:400}}>Inscrições</Text>
                </View>

                <View style={{alignItems:"center"}}>
                    <Avatar.Image size={30} source={require('../assets/logo_Main/goku.jpg')}/>
                    <Text style={{fontSize:15, fontWeight:400}}>Você</Text>
                </View>   
           </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"white", 
        gap:15
    },
    viewSearch:{
        width:"100%",
        flexDirection:"row", 
        alignItems:"center",
        marginTop:20, 
        justifyContent:"space-between",
        padding:10
    },
    search:{
        borderColor:"#000",
        borderWidth:1,
        backgroundColor:"white",
        width:"100%"
    }, 
})