// File: com.hbs.backend.config.StaticResourceConfig.java

package com.hbs.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 1. Define the URL path where the resources will be exposed
        // The frontend will use this path, e.g., "http://localhost:8000/uploads/image-name.jpg"
        registry.addResourceHandler("/uploads/**")
                // 2. Map it to the local directory where images are saved
                // "file:uploads/" assumes an 'uploads' folder in the project's root directory.
                // NOTE: Use an absolute path if necessary for production/complex deployments.
                .addResourceLocations("file:uploads/");
    }
}