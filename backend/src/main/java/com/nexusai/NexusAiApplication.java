package com.nexusai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * NexusAI Application Entry Point
 *
 * @EnableAsync      - enables async execution for the workflow engine
 * @EnableScheduling - enables scheduled tasks (workflow schedules, cleanup jobs)
 */
@SpringBootApplication
@EnableAsync
@EnableScheduling
public class NexusAiApplication {
    public static void main(String[] args) {
        SpringApplication.run(NexusAiApplication.class, args);
    }
}
