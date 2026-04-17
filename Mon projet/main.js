import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from "react-native";

class App extends React.Component{
    render(){
        return(
            <View style={styles.contanair}>
                <Text>AlLO SENEGAL</Text>

            </View>
        )
    }
}
  
  
  

     
const styles=StyleSheet.create({
 contanair:{
    backgroundColor:"pink",
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  },
  }
)
Expo.registerRootComponent(App);
