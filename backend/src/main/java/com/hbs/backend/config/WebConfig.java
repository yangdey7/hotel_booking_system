package com.hbs.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // Allow CORS for all endpoints (/**)
        registry.addMapping("/**")
                // Allow requests from your React development server
                .allowedOrigins("http://localhost:3000") 
                // Allow methods needed for image access (GET) and API calls
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 1. Get the absolute path to the 'uploads' folder at the project root.
        String uploadsPath = Paths.get("uploads").toAbsolutePath().toUri().toString();

        // 2. Map the URL path /uploads/** to the file system directory
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(uploadsPath);
    }

    
}