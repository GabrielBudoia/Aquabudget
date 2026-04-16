package com.aquabudget.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI aquaBudgetOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("AquaBudget API")
                        .description("Water Treatment Plant Project Cost Estimation API. " +
                                "Provides parametric cost estimation using EPA/ASCE benchmarks " +
                                "for industrial and municipal WTP projects.")
                        .version("1.0.0")
                        .contact(new Contact().name("AquaBudget Team")))
                .addServersItem(new Server()
                        .url("http://localhost:8080")
                        .description("Development"));
    }
}
