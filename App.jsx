/*import React from 'react';
import { View, Text , Image, Button, Pressable, safeAreaView} from 'react-native';
//import { Alert } from 'react-native/types_generated/index';
//import { TouchableOpacity } from 'react-native/types_generated/index';

const App = () => {
  /*const style ={
    container:{
      {width:"100%",
         hight:"100%", 
         backgroundColor:"black"
    }
  }*/
/* return (
  <safeAreaView style={styles.container}>
  <View>
    <Text style={style.text}>raj</Text>
    <Image
    style={{width:200, hight:300}}  
    source={{uri:"data:image/jpeg;base64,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"}} />
  

  <Pressable style={style.button}>

    <text style={style.btntxt}>press me </text>
  </Pressable>
</safeAreaView>
  
  </View>
);
};

export default App;

const style= StyleSheet.create({
container:{
width:"100%",
       hight:"100%", 
       backgroundColor:"black"

}
text:{
={{color:"white",
  fontsize:20,
   fontWeight:"bold"}}
}
button:{
{paddind:10,
   backgroundColor:"yellow"}
}

btnTExt:{
color : "white",
flexweight : "500",
fontSize:16,

}
}) */






/*import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View>
      <Homescreen />
    </View>
  )
}

export default App

const styles = StyleSheet.create({})*/