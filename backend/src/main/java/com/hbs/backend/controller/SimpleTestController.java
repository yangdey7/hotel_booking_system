package com.hbs.backend.controller;

import com.hbs.backend.model.TestDocument;
import com.hbs.backend.repository.TestDocumentRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Date;

@RestController
public class SimpleTestController {

    private final TestDocumentRepository repository;

    // Constructor Injection (Non-Lombok replacement for @RequiredArgsConstructor)
    public SimpleTestController(TestDocumentRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/create-collection")
    public String createCollectionTest() {
        try {
            // 1. Create a dummy document (using the non-Lombok constructor)
            TestDocument doc = new TestDocument("Collection creation test at " + new Date());

            // 2. Save the document. This is the action that FORCES the MongoDB collection to be created.
            this.repository.save(doc);

            // 3. Verify the count
            long count = this.repository.count();

            return "SUCCESS: Document saved. The 'connection_tests' collection should now be visible in MongoDB Atlas with " + count + " document(s).";

        } catch (Exception e) {
            System.err.println("Error during collection creation test: " + e.getMessage());
            return "FAILURE: Could not save document. Check application logs for details.";
        }
    }
}