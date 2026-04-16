package com.aquabudget;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
class AquaBudgetApplicationTests {

    @Test
    void contextLoads() {
        // Verifica que o contexto Spring arranca sem erros
    }
}
