package com.contactsync.account;

import android.util.Log;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;
import com.contactsync.account.AccountModule;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class AccountPackage implements ReactPackage {
    @Override
    public List<ViewManager>createViewManagers(ReactApplicationContext reactContext) {
        return Collections.emptyList();
    }

    @Override
    public List<NativeModule> createNativeModules(
            ReactApplicationContext reactContext) {
        List<NativeModule> modules = new ArrayList<>();

        modules.add(new AccountModule(reactContext));
      Log.d("AccountPackage", "Log just to check if this code gets executed");
        return modules;
    }
}
