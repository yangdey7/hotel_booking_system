package com.hbs.backend.util;

import com.hbs.backend.model.TestDocument;
import com.hbs.backend.repository.TestDocumentRepository;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(prefix = "app.connection-test", name = "enabled", havingValue = "true")
public class ConnectionTestRunner implements CommandLineRunner {

    // Spring automatically injects the repository interface
    private final TestDocumentRepository repository;

    public ConnectionTestRunner(TestDocumentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println("STARTING MONGODB CONNECTION TEST...");

        try {
            // Clean up any existing test records
            repository.deleteAll();

            // 1. CREATE: Create a document
            TestDocument newDoc = new TestDocument("Connection Successful! Timestamp: " + System.currentTimeMillis());

            // 2. SAVE: Save the document to MongoDB
            TestDocument savedDoc = repository.save(newDoc);
            System.out.println("   -> SUCCESS: Document saved with ID: " + savedDoc.getId());

            // 3. RETRIEVE & COUNT: Verify it was saved
            long count = repository.count();
            System.out.println("   -> SUCCESS: Total documents in 'connection_tests' collection: " + count);

            System.out.println("MONGODB CONNECTION TEST PASSED!");

        } catch (Exception e) {
            System.err.println("MONGODB CONNECTION TEST FAILED!");
            System.err.println("   -> Error: " + e.getMessage());
            // Optionally, throw the exception to stop the application
            // throw e;
        }
    }
}
