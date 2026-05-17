package com.hbs.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

// Maps this class to a collection named 'connection_tests' in MongoDB
@Document(collection = "connection_tests")
public class TestDocument {

    @Id
    private String id;
    private String testMessage;

    // 1. Manually added default (NoArgsConstructor) constructor
    public TestDocument() {
    }

    // 2. Existing constructor
    public TestDocument(String testMessage) {
        this.testMessage = testMessage;
    }

    // 3. Manually added getId() method (Fixes the current error)
    public String getId() {
        return id;
    }

    // 4. Manually added setter/getter for testMessage (good practice)
    public String getTestMessage() {
        return testMessage;
    }

    public void setTestMessage(String testMessage) {
        this.testMessage = testMessage;
    }
}