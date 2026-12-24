package com.leobius.claritas;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PresencePlugin.class);
        registerPlugin(HomeScreenPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
