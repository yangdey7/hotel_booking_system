package com.hbs.backend.validation.booking;

import com.hbs.backend.dto.BookingRequest;
import com.hbs.backend.model.HotelService;
import com.hbs.backend.service.HotelServiceService;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@Order(40)
public class ServiceSelectionValidationHandler extends AbstractBookingValidationHandler {

    private final HotelServiceService hotelServiceService;

    public ServiceSelectionValidationHandler(HotelServiceService hotelServiceService) {
        this.hotelServiceService = hotelServiceService;
    }

    @Override
    public void handle(BookingValidationContext context) {
        BookingRequest request = context.getRequest();

        if (request.getServiceIds() == null || request.getServiceIds().isEmpty()) {
            context.setServices(List.of());
            handleNext(context);
            return;
        }

        if (request.getServiceIds().stream().anyMatch(this::isBlank)) {
            throw new IllegalArgumentException("Service IDs cannot be blank.");
        }

        List<HotelService> services = hotelServiceService.getServicesByIds(request.getServiceIds());
        validateAllRequestedServicesExist(request.getServiceIds(), services);
        validateServicesAreBookable(services);

        context.setServices(services);
        handleNext(context);
    }

    private void validateAllRequestedServicesExist(List<String> requestedIds, List<HotelService> services) {
        Set<String> foundIds = services.stream()
                .map(HotelService::getId)
                .collect(Collectors.toSet());

        Set<String> missingIds = new HashSet<>(requestedIds);
        missingIds.removeAll(foundIds);

        if (!missingIds.isEmpty()) {
            throw new IllegalArgumentException("Invalid service IDs: " + String.join(", ", missingIds));
        }
    }

    private void validateServicesAreBookable(List<HotelService> services) {
        LocalDate today = LocalDate.now();

        for (HotelService service : services) {
            if (!service.getIsAvailable()) {
                throw new IllegalStateException("Service is not available: " + service.getName());
            }

            if (service.getValidUntil() != null && service.getValidUntil().isBefore(today)) {
                throw new IllegalStateException("Service is expired: " + service.getName());
            }
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
