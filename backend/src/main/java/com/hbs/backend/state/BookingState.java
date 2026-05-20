package com.hbs.backend.state;

import com.hbs.backend.context.BookingContext;

/**
 * Base interface for all booking states.
 * Each state defines allowed transitions and behaviors.
 */
public interface BookingState {

    /**
     * Transition to confirmed state (e.g., after payment)
     */
    void confirm(BookingContext context);

    /**
     * Transition to checked-in state (guest arrives)
     */
    void checkIn(BookingContext context);

    /**
     * Transition to completed state (guest checks out)
     */
    void checkout(BookingContext context);

    /**
     * Transition to canceled state
     */
    void cancel(BookingContext context);

    /**
     * Mark payment as paid for this booking
     */
    void markAsPaid(BookingContext context);

    /**
     * Get the current state name
     */
    String getStateName();

    /**
     * Check if this state allows modifications
     */
    boolean canModify();
}
