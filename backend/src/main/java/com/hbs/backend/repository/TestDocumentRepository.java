package com.hbs.backend.repository;

import com.hbs.backend.model.TestDocument;
import org.springframework.data.mongodb.repository.MongoRepository;

// The interface takes the Model class and the type of the @Id field (String)
public interface TestDocumentRepository extends MongoRepository<TestDocument, String> {
    // No code needed inside! Spring does the magic.
}