package com.hbs.backend.validation.booking;

import com.hbs.backend.dto.BookingRequest;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class BookingValidationChain {

    private final BookingValidationHandler firstHandler;

    public BookingValidationChain(List<BookingValidationHandler> handlers) {
        if (handlers.isEmpty()) {
            throw new IllegalStateException("At least one booking validation handler is required.");
        }

        for (int i = 0; i < handlers.size() - 1; i++) {
            handlers.get(i).setNext(handlers.get(i + 1));
        }

        this.firstHandler = handlers.get(0);
    }

    public BookingValidationContext validate(BookingRequest request) {
        BookingValidationContext context = new BookingValidationContext(request);
        firstHandler.handle(context);
        return context;
    }
}
