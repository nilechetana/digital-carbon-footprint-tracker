package com.carbontracker.config;

import org.junit.jupiter.api.Test;

import java.lang.reflect.Field;

import static org.junit.jupiter.api.Assertions.assertThrows;

public class FirebaseInitializerUnitTest {

    @Test
    public void init_throwsWhenServiceAccountPathIsInvalid() throws Exception {
        FirebaseInitializer init = new FirebaseInitializer();
        Field f = FirebaseInitializer.class.getDeclaredField("serviceAccountPath");
        f.setAccessible(true);
        f.set(init, "C:/this/path/does/not/exist/firebase.json");

        assertThrows(IllegalStateException.class, init::init);
    }
}
