import Ionicons from '@expo/vector-icons/Ionicons';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


const days = [
  {
    id: '1',
    title: 'All'
  },
  {
    id: '2',
    title: 'Today'
  },
  {
    id: '3',
    title: 'This Week'
  },
  {
    id: '4',
    title: 'This Month'
  },
  {
    id:'5',
    title: 'Last 6 Month'
  },{
    id:6,
    title:'A year'
  }

]

const daysView = ({ item }) => {
  return (
    <TouchableOpacity  style={{gap:10}}>
      <View style={{
        backgroundColor: '#003b13',
        borderRadius: 20,
        flexWrap: 'wrap',
        marginEnd:10
      }}>
        <Text style={{
          color: 'white',
          fontSize: 20,
          margin: 'auto',
          padding: 8,
          paddingHorizontal: 16

        }}>
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  )
}


export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={styles.text}>
              Delivery Task

            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={40} color="black" />
            </TouchableOpacity>

            <TouchableOpacity>
              <Image source={require('@/assets/images/myimage.png')} style={styles.Image} />
            </TouchableOpacity>
          </View>

        </View>

        <View style={{
          width: '100%', height: 60,
          borderRadius: 10, backgroundColor: '#d9d4d4',
          alignItems: 'center', justifyContent: 'center',
          flexDirection: 'row'
        }}>

          <TouchableOpacity style={{
            width: '48%', height: '80%',
            borderRadius: 10, backgroundColor: 'white',
            justifyContent: 'center'
          }}>
            <View>

              <Text style={{ fontSize: 25, alignSelf: 'center' }}>
                New Order
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={{
            width: '48%', height: '80%',
            borderRadius: 10, backgroundColor: '#003b13', justifyContent: 'center'
          }}>
            <View >
              <Text style={{
                fontSize: 25, color: 'white',
                textAlign: 'center', justifyContent: 'center', alignItems: 'center'
              }}>
                Order History
              </Text>
            </View>
          </TouchableOpacity>

        </View>

        <FlatList
        data={days}
        renderItem={daysView}
        keyExtractor={item => item.id}
        horizontal={true}

        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    gap: 30

  },
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'Arial',


  },
  Image: {
    width: 40,
    height: 40,
    borderRadius: 40
  },
  daysBackground: {
    backgroundColor: '#d9d4d4',
    borderRadius: 20,
    flexWrap: 'wrap'
  },
  daysText: {
    color: 'black',
    fontSize: 20,
    margin: 'auto',
    padding: 8,
    paddingHorizontal: 16
  }
})
