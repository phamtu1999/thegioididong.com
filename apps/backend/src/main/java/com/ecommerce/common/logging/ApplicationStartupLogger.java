package com.ecommerce.common.logging;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class ApplicationStartupLogger {

    @Value("${server.port:8080}")
    private String port;

    @Value("${spring.application.name:ecommerce-backend}")
    private String appName;

    @EventListener(ApplicationReadyEvent.class)
    public void onApplicationReady() {
        log.info("=========================================================================");
        log.info("Application '{}' is running!", appName);
        log.info("Local URL: http://localhost:{}", port);
        log.info("External URL: http://127.0.0.1:{}", port);
        log.info("API Docs: http://localhost:{}/swagger-ui.html", port);
        log.info("=========================================================================");
    }
}
