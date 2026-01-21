import {
  PermissionsAndroid,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { NativeModules } from 'react-native';
import { DataContext } from '../context/DataContext';

const HomeScreen = () => {
  const [accName, setAccName] = useState('');
  //https://fbleadtest.scvm12.sc.digitalwording.co.in/api/method/hlactivitysync.common_api.app_login
  const [name, setName] = useState('');
  //app@fbleadtest.scvm12.sc.digitalwording.co.in
  const [password, setPassword] = useState('');
  //VYF56568F%^544d
  const { mainData, setMainData } = useContext(DataContext);

  const navigation = useNavigation();
  const { AccountModule } = NativeModules;
  const [key, setKey] = useState('');
  const [secret, setSecret] = useState('');

  //Permission for contacts
  useEffect(() => {
    const requestContactPermission = async () => {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
          {
            title: 'Contact Sync Contact Permission',
            message: 'Onnum bayapada venam... Verum contacts storing thaan...',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('You can use the contacts');
        } else {
          console.log('Contacts permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    };
    requestContactPermission();
  }, []);
  const getResp = async () => {
    console.log('New Click');

    //get key and secret from api:::::
    const url = accName;
    const data = JSON.stringify({
      usr: name,
      pwd: password,
    });

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: data,
      });
      const resp = await response.json();

      const storeKey = async () => {
        console.log('key,...........:', resp.key_details.api_key);
        const key_api = resp.key_details.api_key;
        const secret_api = resp.key_details.api_secret;

        console.log('Resp:', resp);
        console.log('KEY123: ', key_api);
        console.log('Secret123: ', secret_api);
        navigation.navigate('Sample');
        console.log('CHECKING: ', key_api);
        NativeModules.AccountModule.addAccountandSync(
          'Raja',
          name,
          key_api,
          secret_api,
        );

        setKey(key_api);
        setSecret(secret_api);
        setMainData(resp);
      };

      await storeKey();
    } catch (e) {
      console.log('Error: ', e);
    }

    console.log('KEY: ', key);
    console.log('Secret: ', secret);
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <View style={styles.inputs}>
          <TextInput
            placeholder="Enter URL"
            value={accName}
            onChangeText={setAccName}
          />
        </View>
        <View style={styles.inputs}>
          <TextInput
            placeholder="Enter Username"
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={styles.inputs}>
          <TextInput
            placeholder="Enter Password"
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <View style={styles.btn}>
          <TouchableOpacity style={styles.btnBtn} onPress={() => getResp()}>
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 17 }}>
              Login
            </Text>
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={styles.btnBtn}
            onPress={() => requestContactPermission()}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 17 }}>
              Permit
            </Text>
          </TouchableOpacity> */}
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dddddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    // borderColor: '#050505',
    // borderWidth: 2,
    // padding: 20,
    width: '85%',
    paddingVertical: 20,
    flexDirection: 'column',
    gap: 10,
    justifyContent: 'center',
    // alignItems: 'center',
    borderRadius: 7,
    // elevation: 5,
  },
  inputs: {
    padding: 7,
    backgroundColor: '#bebebe',
    marginHorizontal: 2,
    borderRadius: 9,
    elevation: 3,
  },
  btn: {
    flex: 1,
    alignSelf: 'center',
    gap: 20,
    flexDirection: 'column',
  },
  btnBtn: {
    // elevation: 2,
    borderRadius: 8,
    height: 40,
    width: 90,
    backgroundColor: '#6d8fff',
    alignItems: 'center',
    padding: 8,
  },
});
