import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DataContext } from '../context/DataContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const ContactsScreen = () => {
  // const [key, setKey] = useState('');
  // const [secret, setSecret] = useState('');
  const [contacts, setContacts] = useState([]);

  // console.log('Contact:');
  // const { data } = useContext(DataContext);
  // console.log(data);

  //getting data from api
  const getResp = async () => {
    const url = `https://fbleadtest.scvm12.sc.digitalwording.co.in/api/resource/HL Contacts?fields=["contact_name", "mobile_no", "email", "owner", "name"]&filters={"owner":"app@fbleadtest.scvm12.sc.digitalwording.co.in"}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const resp = await response.json();
      return resp;
    } catch (e) {
      console.log('Error: ', e);
    }
  };

  getResp()
    .then(data => {
      console.log('Received: ', data);
      setContacts(data.data);
    })
    .catch(error => {
      console.log('Error: ', error);
    });

  // const Contacts = [
  //   {
  //     contact_name: 'Irukka',
  //     mobile_no: '916386036888',
  //     email: 'irukku@gmail.com',
  //     owner: 'app@fbleadtest.scvm12.sc.digitalwording.co.in',
  //     name: 14112,
  //   },
  //   {
  //     contact_name: 'Ucjcj',
  //     mobile_no: '916686866868',
  //     email: null,
  //     owner: 'app@fbleadtest.scvm12.sc.digitalwording.co.in',
  //     name: 25485,
  //   },
  //   {
  //     contact_name: 'Taed',
  //     mobile_no: '34567890456',
  //     email: '',
  //     owner: 'app@fbleadtest.scvm12.sc.digitalwording.co.in',
  //     name: 25486,
  //   },
  //   {
  //     contact_name: 'Guvjvigig',
  //     mobile_no: '+9163838368686868',
  //     email: 'uvigigivgiviv@gmail.com',
  //     owner: 'app@fbleadtest.scvm12.sc.digitalwording.co.in',
  //     name: 46002,
  //   },
  //   {
  //     contact_name: 'Sample Contact 1',
  //     mobile_no: '+91990000001',
  //     email: 'sample1@example.com',
  //     owner: 'app@fbleadtest.scvm12.sc.digitalwording.co.in',
  //     name: 46003,
  //   },
  // ];

  // setKey(data.key_details.api_key);
  // setSecret(data.key_details.api_secret);
  // useEffect(() => {
  // getContacts();
  //print Contacts:::
  // const printContacts = async () => {
  //   console.log('Inside printContacts...');
  //   try {
  //   } catch (e) {
  //     console.log('Error: ', e);
  //   }
  // };
  // console.log('Key: ', key);
  // console.log('Secret :', secret);
  // }, []);

  // console.log('Contacts Arrived: ', Contacts);
  // console.log('Length: ', Contacts.length);
  return (
    <View style={styles.container}>
      {/* <Text>ContactsScreen{acc}</Text> */}
      <View style={styles.header}>
        <Text style={styles.headerTxt}>Welcome!!!</Text>
        {/* <Text style={styles.headerTxt}>Key: {key}</Text> */}
        {/* <Text style={styles.headerTxt}>Secret: {secret}</Text> */}
        {/* <Text>Total Contacts: {data.length}</Text> */}
      </View>
      <SafeAreaView style={{ flex: 1 }}>
        <View>
          <FlatList
            data={contacts}
            renderItem={({ item }) => (
              <View style={styles.contact}>
                <Text style={styles.text}>{item.contact_name}</Text>
                <Text style={styles.num}>{item.mobile_no}</Text>
              </View>
            )}
            keyExtractor={item => item.name}
          />
          {/* {Contacts.map(item => {
            <View style={styles.contact}>
              <Text style={styles.text}>{item.contact_name}</Text>
              <Text style={styles.num}>{item.mobile_no}</Text>
            </View>;
          })} */}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ContactsScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dddddd',
    justifyContent: 'center',
    // alignItems: 'center',
  },
  headerTxt: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  header: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    height: 70,
    marginTop: 20,
    backgroundColor: '#9db4ff',
    // color: '#fff',
  },
  contact: {
    borderRadius: 9,
    backgroundColor: '#3776ff',
    padding: 19,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  num: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    marginTop: 7,
  },
});

// const key = route.params.Api_Key;
// const secret = route.params.Api_secret;
