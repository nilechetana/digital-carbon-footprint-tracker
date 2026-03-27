package com.carbontracker.security;

import org.junit.jupiter.api.Test;

import java.lang.reflect.Field;

import static org.junit.jupiter.api.Assertions.assertThrows;

public class JwtUtilUnitTest {

    @Test
    public void init_throwsWhenSecretTooShort() throws Exception {
        JwtUtil util = new JwtUtil();
        Field f = JwtUtil.class.getDeclaredField("jwtSecret");
        f.setAccessible(true);
        f.set(util, "short-secret");

        assertThrows(IllegalStateException.class, util::init);
    }
}
