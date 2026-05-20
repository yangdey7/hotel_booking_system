package com.hbs.backend;

import com.mongodb.ConnectionString;
import com.mongodb.MongoClientSettings;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.MongoTemplate;

@Configuration
public class MongoConfig {

    // IMPORTANT: Insert your actual full connection string here.
    // The format is mandatory for Atlas.
    private final String atlasUri = "mongodb+srv://12230028gcit_db_user:E4L7c6FwT1hiTv5n@hbs.skswgk1.mongodb.net/hbs?retryWrites=true&w=majority&appName=hbs";
    private final String databaseName = "hbs";

    @Bean
    public MongoClient mongoClient() {
        // Use the ConnectionString object to ensure proper parsing of the srv URI
        ConnectionString connectionString = new ConnectionString(atlasUri);

        MongoClientSettings mongoClientSettings = MongoClientSettings.builder()
                .applyConnectionString(connectionString)
                // Atlas requires SSL, this ensures the setting is applied
                .applyToSslSettings(builder -> builder.enabled(true))
                .build();

        // This creates the client using the custom settings
        return MongoClients.create(mongoClientSettings);
    }

    @Bean
    public MongoTemplate mongoTemplate() {
        // This links the client to the specific database name
        return new MongoTemplate(mongoClient(), databaseName);
    }
}