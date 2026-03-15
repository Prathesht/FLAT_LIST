import React from 'react';
import {View, FlatList, StyleSheet, Text, Image} from 'react-native';
import {SafeAreaView,SafeAreaProvider} from 'react-native-safe-area-context';

const DATA = [
  {
    id: '1',
    name: 'Prathesh',
    role: 'Software Developer',
    age: '23',
    image: require('./Assets/profile-boy.png'),
    color:'#6B9FE4'
  },
  {
    id: '2',
    name: 'Sushmitha',
    role: 'App Developer',
    age: '23',
    image: require('./Assets/Girl-profile2.png'),
    color:'#F5A623'
  },
  {
    id: '3',
    name: 'Deva Dharshini',
    role: 'UI Designer',
    age: '20',
    image: require('./Assets/Girl-profile3.png'),
    color:'#E8567A'
  },
  {
    id: '4',
    name: 'Gowsalya',
    role: 'App Developer',
    age: '26',
    image: require('./Assets/Girl-profile4.png'),
    color:'#A06FD8'
  },
];

const Item = ({name, age, role, image, color}) => (
  <View style={[styles.item, {backgroundColor: color}]}>
    
    <Image source={image} style={styles.image} />

    <View style={styles.row}>
      <Text style={styles.sharedText}>{name}</Text>
      <Text style={styles.sharedText}>{role}</Text>
    </View>

    <Text style={styles.sharedText}>{age}</Text>

  </View>
);

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
       <Text style={styles.heading}>Designers</Text>
      <FlatList
        data={DATA}
       renderItem={({item}) => (
  <Item
    name={item.name}
    age={item.age}
    role={item.role}
    image={item.image}
    color={item.color}
  />
)}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
   </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  item: {
    marginTop:20,
    padding: 13,
    marginHorizontal: 16,
    borderRadius:10
  },
sharedText: {
  fontSize: 20,
  color: '#ffffffcc',
  marginBottom: 8,
  fontWeight: 'bold',
},
  image: {
  width: 60,
  height: 60,
  borderRadius: 32,
  borderWidth: 2,
  borderColor: '#fff',
},
heading:{
fontSize:40,
marginHorizontal: 16,
marginTop:10,
fontWeight:'bold'
},
row:{
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center'
}
});

export default App;