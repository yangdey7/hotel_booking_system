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
import com.hbs.backend.repository.RoomRepository;
import com.hbs.backend.state.BookingState;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final HotelServiceService hotelServiceService;

    @Autowired
    private RoomInventoryService roomInventoryService;


    @Autowired
    private GuestNotificationService guestNotificationService;

    @Autowired
    private Map<String, BookingState> stateMap;

    @Autowired
    public BookingService(BookingRepository bookingRepository, RoomRepository roomRepository, HotelServiceService hotelServiceService) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
        this.hotelServiceService = hotelServiceService;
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
        List<ServiceSummary> serviceSummaries = booking.getServices().stream()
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
        if (request.getCheckInDate().isBefore(LocalDate.now()) || !request.getCheckInDate().isBefore(request.getCheckOutDate())) {
            throw new IllegalArgumentException("Invalid check-in/check-out dates.");
        }

        // 1. Find and Assign Room
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new IllegalArgumentException("Room ID not valid."));

        // FIX: Use room.getIsAvailable() and check if it's NOT available (reserved)
        if (!room.getIsAvailable()) {
            throw new IllegalStateException("Room is already reserved.");
        }

        // 2. Calculate Base Price
        long nights = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        if (nights <= 0) {
            throw new IllegalArgumentException("Booking must be for at least one night.");
        }
        // FIX: Use room.getPrice()
        double basePrice = room.getPrice() * nights;

        // 3. Fetch and Set Services (Resolves @DBRef for saving)
        // FIX: getServicesByIds is now assumed to be in HotelServiceService
        List<HotelService> services = hotelServiceService.getServicesByIds(request.getServiceIds());

        // 4. Create and Save Booking Entity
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

        Booking savedBooking = bookingRepository.save(booking);

        // Mark room as reserved (Simplified)
        // FIX: Use updateAvailability(false)
        room.updateAvailability(false);
        roomRepository.save(room);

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

        // Free up the room (Simplified)
        Room room = booking.getRoom();
        if (room != null) {
            room.updateAvailability(true); // FIX: Use updateAvailability(true)
            roomRepository.save(room);
        }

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

        // Free up the room if confirmed
        if (booking.getRoom() != null && !previousStatus.equals("PENDING")) {
            Room room = booking.getRoom();
            room.updateAvailability(true); // FIX: Use updateAvailability(true)
            roomRepository.save(room);
        }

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