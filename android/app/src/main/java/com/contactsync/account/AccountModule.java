package com.contactsync.account;

import android.accounts.Account;

import android.content.ContentResolver;
import android.os.Bundle;
import android.provider.ContactsContract;
import android.util.Log;

import androidx.annotation.NonNull;

import com.contactsync.sync.ContactSyncAdapter;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import android.accounts.AccountManager;
import android.util.Log;

public class AccountModule extends ReactContextBaseJavaModule {
    private static final String TAG = "AccountModule";
    AccountModule(ReactApplicationContext context){
        super(context);
    }

    
    @Override
    public String getName() {
        return "AccountModule";
    }

    @ReactMethod
    public void addAccountandSync(String name,String accName, String api_key, String api_secret ){
        Log.d("AccountModule", "Account Recieved "+name);
        Log.d("AccountModule", "API Recieved "+api_key);
        AccountManager accountManager = AccountManager.get(getReactApplicationContext());
        Bundle userdata = new Bundle();
        String password = "Password";
        userdata.putString("KEY", api_key);
        userdata.putString("SECRET", api_secret);
        // String type = "Google"
        Account account = new Account(accName,"com.contactsync.account");
        boolean success = accountManager.addAccountExplicitly(account,password,userdata);
       
        if(success){
            Log.d(TAG,"Account created");
    
            ContentResolver.setIsSyncable(
                    account,
                    ContactsContract.AUTHORITY,
                    1
            );
            ContentResolver.addPeriodicSync(account, ContactsContract.AUTHORITY, new Bundle(), 7200);
            ContentResolver.setSyncAutomatically(
                    account,
                    ContactsContract.AUTHORITY,
                    true
            );
                
            Log.e("TEST", "Requesting sync NOW");

        Bundle extras = new Bundle();
        extras.putBoolean(ContentResolver.SYNC_EXTRAS_MANUAL, true);
        extras.putBoolean(ContentResolver.SYNC_EXTRAS_EXPEDITED, true);
    
        ContentResolver.requestSync(
            account,
            ContactsContract.AUTHORITY,
            extras
            );
                }else{
            Log.d(TAG,"Account creation failed. Look at previous logs to investigate");
        }
    }

}
