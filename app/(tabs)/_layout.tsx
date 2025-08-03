import { FontAwesome } from "@expo/vector-icons";
import CheckBox from "expo-checkbox";
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
export default function TabLayout() {

  const [isCompleto, setIsCompleto] = useState([
    { id: 1, title: "Academia", completed: false },
    { id: 2, title: "Fazer as compras aos domingos", completed: false },
        { id: 3, title: "Fazer manutenção no motor do carro", completed: false },
  ]);

  const hora = new Date();

const toggleCheckbox = (id = 0) => {
    const updatedItems = isCompleto.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setIsCompleto(updatedItems);
  };

  return (
      <SafeAreaView style={styles.container}>
        <View style={styles.headerTitle}>
          <Text style={styles.title}>My Checklist</Text>
        </View>
        {/* lista de items */}
        {
          isCompleto.map((item) => (
            <View key={item.id} style={styles.takes}>
              <View style={styles.takesList}>
                <View style={{flexDirection:'row',flexWrap:'wrap', justifyContent:'flex-start', alignItems:'center'}}>
                  <FontAwesome style={{marginRight:10}} size={15} name="quote-left" color="#fff" />
                  <Text style={styles.items}>{item.title}</Text>
                  <FontAwesome style={{marginLeft:10}} size={15} name="quote-right" color="#fff" />
                </View>
                <Text style={styles.data}>{hora.toUTCString()}</Text>
              </View>
              <View  style={[styles.checkbox]}>
                <CheckBox style={{borderRadius:50, height:30, width:30, borderWidth:0, backgroundColor:"#55dcd8"}}
                  value={item.completed}
                  onValueChange={
                    ()=> toggleCheckbox(item.id)
                  }
                />
              </View>
            </View>
          ))
        }
        {/* fim da lista de items */}

      </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#55dcd8"
  },
  headerTitle:{
    marginTop: 50,
    marginLeft:30
  },
  title:{
    color: "#fff",
    fontSize:20,
    margin:20
  },
  takes:{
    flexDirection: 'row',
    marginTop:15,
    marginLeft:15,
    marginRight:15,
    padding:15,
    borderRadius:15,
    backgroundColor:"#11b9b1",
  },
  takesList:{
    flex:1,
    flexDirection: 'column',
  },
  checkbox:{
    margin: 10,
    justifyContent:'center',
    alignItems:'center',
  },
  items:{
    color:"#fff",
    fontSize:20,
    fontWeight:'600'
  },
  data:{
    marginTop:12,
    color:"#fff"
  }
})