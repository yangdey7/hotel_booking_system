package com.hbs.backend.service;

import com.hbs.backend.context.BookingContext;
import com.hbs.backend.dto.BookingRequest;
import com.hbs.backend.dto.BookingResponse;
import com.hbs.backend.dto.BookingResponse.ServiceSummary;
import com.hbs.backend.dto.StateTransitionResponse;
import com.hbs.backend.model.Booking;
import com.hbs.backend.model.HotelService;
import com.hbs.backend.model.Room;
import com.hbs.backend.repository.BookingRepository;
import com.hbs.backend.pricing.RoomPricingService;
import com.hbs.backend.state.BookingState;
import com.hbs.backend.validation.booking.BookingValidationChain;
import com.hbs.backend.validation.booking.BookingValidationContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomInventoryService roomInventoryService;
    private final GuestNotificationService guestNotificationService;
    private final Map<String, BookingState> stateMap;
    private final BookingValidationChain bookingValidationChain;
    private final RoomPricingService roomPricingService;

    @Autowired
    public BookingService(
            BookingRepository bookingRepository,
            RoomInventoryService roomInventoryService,
            GuestNotificationService guestNotificationService,
            Map<String, BookingState> stateMap,
            BookingValidationChain bookingValidationChain,
            RoomPricingService roomPricingService
    ) {
        this.bookingRepository = bookingRepository;
        this.roomInventoryService = roomInventoryService;
        this.guestNotificationService = guestNotificationService;
        this.stateMap = stateMap;
        this.bookingValidationChain = bookingValidationChain;
        this.roomPricingService = roomPricingService;
    }

    private BookingContext createAndAttachContext(Booking booking) {
        BookingContext context = new BookingContext(booking, roomInventoryService, stateMap);
        context.attach(guestNotificationService);
        return context;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    private BookingResponse mapToBookingResponse(Booking booking) {
        List<HotelService> services = booking.getServices() != null ? booking.getServices() : List.of();
        List<ServiceSummary> serviceSummaries = services.stream()
                .filter(java.util.Objects::nonNull) // <-- ADDED: Filter out null services
                .map(s -> new ServiceSummary(
                        s.getId(),
                        s.getName(),
                        s.getPrice()
                ))
                .collect(Collectors.toList());

        // Note: The Room object is fetched via @DBRef.
        Room assignedRoom = booking.getRoom();

        return new BookingResponse(
                booking.getBookingID(),
                booking.getGuestName(),
                booking.getGuestEmail(),
                booking.getGuestPhone(),
                // FIX: Use assignedRoom.getRoomID()
                assignedRoom != null ? assignedRoom.getRoomID() : null,
                assignedRoom != null ? assignedRoom.getRoomNumber() : null,
                // FIX: Use assignedRoom.getType()
                assignedRoom != null ? assignedRoom.getType() : null,
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getBasePrice(),
                booking.getTotalPrice(),
                serviceSummaries,
                booking.getStatus(),
                booking.getPaymentStatus(),
                null // message not needed for detail view
        );
    }

    private Booking getBookingEntityById(String id) {
        return bookingRepository.findByBookingId(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking with ID " + id + " not found."));
    }

    // --- CRUD Operations ---

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        BookingValidationContext validationContext = bookingValidationChain.validate(request);
        Room room = validationContext.getRoom();
        List<HotelService> services = validationContext.getServices();
        double basePrice = roomPricingService.calculateBasePrice(
                room,
                request.getCheckInDate(),
                request.getCheckOutDate()
        );

        Booking booking = new Booking();
        booking.setGuestName(request.getGuestName());
        booking.setGuestEmail(request.getGuestEmail());
        booking.setGuestPhone(request.getGuestPhone());
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setRoom(room); // Set DBRef Room
        booking.setRoomId(room.getRoomID()); // FIX: Use getRoomID()
        booking.setBasePrice(basePrice);
        booking.setServices(services); // Auto-calculates totalPrice via custom setter
        booking.setCreatedAt(LocalDateTime.now());
        booking.setUpdatedAt(LocalDateTime.now());

        // Set initial status values (defaulted in model, but setting here is clear)
        booking.changeStatus("PENDING");
        booking.setPaymentStatus("UNPAID");

        boolean reserved = roomInventoryService.reserveRoom(
                room.getRoomID(),
                request.getCheckInDate(),
                request.getCheckOutDate()
        );
        if (!reserved) {
            throw new IllegalStateException("Room is already reserved.");
        }

        Booking savedBooking;
        try {
            room.updateAvailability(false);
            savedBooking = bookingRepository.save(booking);
        } catch (RuntimeException ex) {
            roomInventoryService.releaseRoom(room.getRoomID(), request.getCheckInDate(), request.getCheckOutDate());
            throw ex;
        }

        BookingContext context = createAndAttachContext(savedBooking);
        context.notifyObservers("STATUS_CHANGE");

        return mapToBookingResponse(savedBooking);
    }

    public List<BookingResponse> getAllBookingResponses() {
        return bookingRepository.findAll().stream()
                .map(this::mapToBookingResponse)
                .collect(Collectors.toList());
    }

    public BookingResponse getBookingResponseById(String id) {
        Booking booking = getBookingEntityById(id);
        return mapToBookingResponse(booking);
    }

    // --- State Transition Methods ---

    @Transactional
    public StateTransitionResponse confirmBooking(String id) {
        Booking booking = getBookingEntityById(id);
        String previousStatus = booking.getStatus();

        if (!previousStatus.equals("PENDING")) {
            throw new IllegalStateException("Cannot confirm. Current status is " + previousStatus);
        }
//        booking.changeStatus("CONFIRMED");
        booking.setUpdatedAt(LocalDateTime.now());

        BookingContext context = createAndAttachContext(booking);
        context.confirm();

        bookingRepository.save(booking);
        return new StateTransitionResponse(id, previousStatus, booking.getStatus(), "Booking confirmed.");
    }

    @Transactional
    public StateTransitionResponse checkInBooking(String id) {
        Booking booking = getBookingEntityById(id);
        String previousStatus = booking.getStatus();

        if (!previousStatus.equals("CONFIRMED")) {
            throw new IllegalStateException("Cannot check in. Current status is " + previousStatus);
        }
//        booking.changeStatus("CHECKED_IN");
        booking.setUpdatedAt(LocalDateTime.now());

        BookingContext context = createAndAttachContext(booking);
        context.checkIn();

        bookingRepository.save(booking);
        return new StateTransitionResponse(id, previousStatus, booking.getStatus(), "Guest checked in.");
    }

    @Transactional
    public StateTransitionResponse checkoutBooking(String id) {
        Booking booking = getBookingEntityById(id);
        String previousStatus = booking.getStatus();

        if (!previousStatus.equals("CHECKED_IN")) {
            throw new IllegalStateException("Cannot check out. Current status is " + previousStatus);
        }
        // NOTE: Frontend maps CHECKED_OUT to "Completed"
//        booking.changeStatus("CHECKED_OUT");
        booking.setUpdatedAt(LocalDateTime.now());

        BookingContext context = createAndAttachContext(booking);
        context.complete();

        bookingRepository.save(booking);

        return new StateTransitionResponse(id, previousStatus, booking.getStatus(), "Booking completed.");
    }

    @Transactional
    public StateTransitionResponse cancelBooking(String id) {
        Booking booking = getBookingEntityById(id);
        String previousStatus = booking.getStatus();

        if (previousStatus.equals("CHECKED_OUT") || previousStatus.equals("CANCELED")) {
            throw new IllegalStateException("Cannot cancel. Booking is already " + previousStatus);
        }
//        booking.changeStatus("CANCELED");
        booking.setUpdatedAt(LocalDateTime.now());

        BookingContext context = createAndAttachContext(booking);
        context.cancel();

        bookingRepository.save(booking);

        return new StateTransitionResponse(id, previousStatus, booking.getStatus(), "Booking canceled.");
    }

    @Transactional
    public StateTransitionResponse markPaymentAsPaid(String id) {
        Booking booking = getBookingEntityById(id);
        String previousStatus = booking.getPaymentStatus();

        if (previousStatus.equals("PAID")) {
            throw new IllegalStateException("Payment already marked as paid.");
        }
//        booking.setPaymentStatus("PAID");
        booking.setUpdatedAt(LocalDateTime.now());

        BookingContext context = createAndAttachContext(booking);
        context.markAsPaid();

        bookingRepository.save(booking);

        return new StateTransitionResponse(id, previousStatus, booking.getPaymentStatus(), "Payment marked as paid.");
    }
}
