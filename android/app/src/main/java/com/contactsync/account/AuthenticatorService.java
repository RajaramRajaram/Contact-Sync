package com.contactsync.account;


import android.app.Service;
import android.content.Intent;
import android.os.IBinder;

import java.net.Authenticator;

import javax.annotation.Nullable;
public class AuthenticatorService extends Service {
    @Override
    public IBinder onBind(Intent intent) {
        CustomAuthenticator authenticator = new CustomAuthenticator(this);
        return authenticator.getIBinder();
    }

}
