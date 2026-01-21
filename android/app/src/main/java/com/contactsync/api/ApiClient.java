package com.contactsync.api;

import android.util.Log;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

public class ApiClient {

    public static class Contact {
        public String contact_name;
        public String mobile_no;
    }

    public static List<Contact> fetchContacts(String apiKey, String apiSecret) {

        List<Contact> list = new ArrayList<>();

        try {
            URL url = new URL(
                    "https://fbleadtest.scvm12.sc.digitalwording.co.in/api/resource/HL Contacts?fields=[\"contact_name\", \"mobile_no\"]&filters={\"owner\":\"app@fbleadtest.scvm12.sc.digitalwording.co.in\"}&limit_start=0&limit_page_length=2000"
            );

            HttpURLConnection connection =
                    (HttpURLConnection) url.openConnection();

            connection.setRequestMethod("GET");


            connection.setRequestProperty(
                    "Authorization",
                    "token " + apiKey + ":" + apiSecret
            );

            connection.setConnectTimeout(10000);
            connection.setReadTimeout(10000);

            InputStream inputStream =
                    connection.getResponseCode() >= 400
                            ? connection.getErrorStream()
                            : connection.getInputStream();

            BufferedReader reader =
                    new BufferedReader(new InputStreamReader(inputStream));

            StringBuilder json = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                json.append(line);
            }

            reader.close();
            connection.disconnect();
            Log.d("RESPONSE: ","REcieved data: "+json);
            Log.d("RESPONSE2: ","REcieved data2: "+json.toString());
            list = parseResponse(json.toString());

        } catch (Exception e) {
            Log.e("API", "Error", e);
        }

        return list;
    }

    private static List<Contact> parseResponse(String json) throws Exception {

        List<Contact> list = new ArrayList<>();

        JSONObject root = new JSONObject(json);
        JSONArray data = root.getJSONArray("data");

        for (int i = 0; i < data.length(); i++) {
            JSONObject obj = data.getJSONObject(i);

            Contact c = new Contact();
            c.contact_name = obj.optString("contact_name");
            c.mobile_no = obj.optString("mobile_no");

            if (!c.mobile_no.isEmpty()) {
                list.add(c);
            }
        }

        return list;
    }
}
