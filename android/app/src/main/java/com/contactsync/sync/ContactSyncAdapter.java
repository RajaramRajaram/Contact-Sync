package com.contactsync.sync;

import android.accounts.Account;
import android.accounts.AccountManager;
import android.content.AbstractThreadedSyncAdapter;
import android.content.ContentProviderClient;
import android.content.ContentResolver;
import android.content.Context;
import android.content.SyncResult;
import android.os.Bundle;
import android.util.Log;

import com.contactsync.api.ApiClient;
import com.contactsync.contacts.ContactsRepository;

import java.util.List;

public class ContactSyncAdapter extends AbstractThreadedSyncAdapter {
     ContentResolver contentResolver;

    public ContactSyncAdapter(Context context, boolean autoInitialize) {
        super(context, autoInitialize);
        Log.d("SYNC", "SyncAdapter CREATED");
        contentResolver = context.getContentResolver();
    }
    public ContactSyncAdapter(Context context,boolean autoInitialize,boolean allowParallelSyncs) {
        super(context, autoInitialize, allowParallelSyncs);
       Log.d("SYNC", "SyncAdapter CREATED2");
        contentResolver = context.getContentResolver();
        
    }

    @Override
    public void onPerformSync(
            Account account, Bundle extras, String authority,
            ContentProviderClient provider, SyncResult syncResult) {
        Log.d("SYNC", "On Perform sync ");
        AccountManager accountManager =  AccountManager.get(getContext());
        String myKey = accountManager.getUserData(account, "KEY");
        String mSecret = accountManager.getUserData(account, "SECRET");

        Log.d("SYNC", "ApiKey: "+myKey);
        List<ApiClient.Contact> contacts = ApiClient.fetchContacts(myKey, mSecret);

        ContactsRepository.insertContacts(
                getContext(),
                account,
                contacts
        );
    }
}
