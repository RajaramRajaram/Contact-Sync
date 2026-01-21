package com.contactsync.sync;

import android.app.Service;
import android.content.Intent;
import android.os.IBinder;

public class SyncService extends Service {

    private static ContactSyncAdapter syncAdapter = null;
    private static final Object sSyncAdapterLock = new Object();

    @Override
    public void onCreate() {

        synchronized (sSyncAdapterLock) {
            if (syncAdapter == null) {
                syncAdapter = new ContactSyncAdapter(getApplicationContext(), true);
            }   
        }
    }
    @Override
    public IBinder onBind(Intent intent) {
        
        return syncAdapter.getSyncAdapterBinder();
    }
}
