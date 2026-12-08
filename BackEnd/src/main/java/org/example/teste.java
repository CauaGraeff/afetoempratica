package org.example;

import org.example.service.GeminiService;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Profile;

@SpringBootConfiguration
@Profile("manual-gemini-test")
@EnableAutoConfiguration(exclude = {
        DataSourceAutoConfiguration.class,
        HibernateJpaAutoConfiguration.class
})
@Import(GeminiService.class)
public class teste {
    public static void main(String[] args) {
        SpringApplication application = new SpringApplication(teste.class);
        application.setWebApplicationType(WebApplicationType.NONE);
        application.setAdditionalProfiles("manual-gemini-test");

        try (ConfigurableApplicationContext context = application.run(args)) {
            GeminiService geminiService = context.getBean(GeminiService.class);
            System.out.println("Chamando a API Gemini...");
            String response;
            try {
                response = geminiService.ask("Responda apenas: OK");
            } catch (RuntimeException exception) {
                System.err.println("A chamada ao Gemini falhou: " + exception.getMessage());
                throw exception;
            }
            System.out.println("Resposta do Gemini: " + response);
        }
    }
}
