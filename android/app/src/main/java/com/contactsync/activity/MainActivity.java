package com.contactsync.activity;
import android.accounts.Account;
import android.accounts.AccountManager;
import android.content.ContentResolver;
import android.content.Context;
import android.nfc.Tag;
import android.os.Bundle;
import android.util.Log;

import androidx.fragment.app.FragmentActivity;

public class MainActivity extends FragmentActivity {


 public static final String AUTHORITY = "app_package.provider";
 public static final String ACCOUNT_TYPE = "com.contactsync.account";
 public static final String ACCOUNT = "synctest72@gmail.com";
 //
 public Account mAccount;
  @Override
 protected void onCreate(Bundle savedInstanceState) {
   mAccount = CreateSyncAccount(this);
 }


 public static Account CreateSyncAccount(Context context) {
     // Create the account type and default account
     Account newAccount = new Account(
             ACCOUNT, ACCOUNT_TYPE);
     // Get an instance of the Android account manager
     AccountManager accountManager =
             (AccountManager) context.getSystemService(
                     ACCOUNT_SERVICE);
     /*
      * Add the account and account type, no password or user data
      * If successful, return the Account object, otherwise report an error.
      */
     accountManager.removeAccountExplicitly(newAccount);
     if (accountManager.addAccountExplicitly(newAccount, null, null)) {
         /*
          * If you don't set android:syncable="true" in
          * in your <provider> element in the manifest,
          * then call context.setIsSyncable(account, AUTHORITY, 1)
          * here.
          */
         Log.d("Msg", "*******CreateSyncAccount: successful ");
         ContentResolver.setSyncAutomatically(newAccount, AUTHORITY, true);
     } else {
         /*
          * The account exists or some other error occurred. Log this, report it,
          * or handle it internally.
          */
         Log.d("Msg", "*******CreateSyncAccount: error occured ");
     }
     return newAccount;
 }


 }
