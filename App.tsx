import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from "react-native";

export default function App() {
  const[monCompteur, setMonCompteur]=useState(0)
  
  const Incrementer=()=>{
    setMonCompteur(monCompteur +1);
    console.log("compteur=",monCompteur)

  }
  return (
    <View style={styles.ecranPrincipal}>
      <View style={styles.rectangle}>
    <Text>Mon projet  </Text>
      </View>
      <Pressable
       style={styles.button}
       onPress={()=>
        console.log("Incrementer")
        
       }
       
       
       >

        <Text>Incrementer !</Text>
      </Pressable>
    </View>
  );
}
const styles=StyleSheet.create({
  ecranPrincipal:{
    backgroundColor:"pink",
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  },
  rectangle:{
    width:500,
    height:300,
    backgroundColor:"white",
    justifyContent:"center",
    
  },
  compteur:{
    textAlign:"center",
    fontSize:30,

  },
  button:{
    backgroundColor:"white",
    padding:10,
    borderRadius:15,
    marginTop:20,
    justifyContent:"center",
    alignItems:"center",
  }
})

