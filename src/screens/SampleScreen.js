import React, { useCallback, useContext, useEffect, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const SampleScreen = () => {
  const { contacts, setContacts } = useContext(DataContext);
  const { mainData } = useContext(DataContext);
  const [key, setKey] = useState(mainData.key_details.api_key);
  const [secret, setSecret] = useState(mainData.key_details.api_secret);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const getResp = async () => {
    const url = `https://fbleadtest.scvm12.sc.digitalwording.co.in/api/resource/HL Contacts?fields=["contact_name", "mobile_no", "email", "owner", "name"]&filters={"owner":"app@fbleadtest.scvm12.sc.digitalwording.co.in"}&limit_start=0&limit_page_length=2000`;
    if (loadingMore || !hasMore) return;
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const resp = await response.json();
      // console.log('Test: ', resp);
      // setContacts(resp.data);
      if (resp.data.length === 0) {
        setHasMore(false);
      } else {
        setContacts(prev => [...prev, ...resp.data]);
        setPage(prev => prev + 1);
      }

      setLoadingMore(false);
    } catch (e) {
      console.log('Error: ', e);
    }
  };
  useEffect(() => {
    getResp();
  }, []);
  // console.log('REsp: ', contacts);

  return (
    <View>
      <Text>Rajaram</Text>
      <Text>Key: {key}</Text>
      <Text>Secret: {secret}</Text>
      <View>
        <FlatList
          data={contacts}
          keyExtractor={item => item.name}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          onEndReached={getResp}
          onEndReachedThreshold={0.6}
          windowSize={5}
          renderItem={({ item }) => (
            <View style={styles.contact}>
              <Text style={styles.text}>{item.contact_name}</Text>
              <Text style={styles.num}>{item.mobile_no}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default SampleScreen;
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
