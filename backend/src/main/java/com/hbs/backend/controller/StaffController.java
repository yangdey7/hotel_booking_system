package com.hbs.backend.controller;

import com.hbs.backend.dto.AuthResponse;
import com.hbs.backend.dto.ErrorResponse;
import com.hbs.backend.dto.StaffLoginRequest;
import com.hbs.backend.dto.StaffRegistrationRequest;
import com.hbs.backend.model.HotelService;
import com.hbs.backend.service.StaffMediator;
import com.hbs.backend.service.StaffService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = {"http://localhost:3000"})
// In a real system, security checks (e.g., @PreAuthorize("hasRole('STAFF')")) would be here
public class StaffController {

    private final StaffService staffService;

    private StaffMediator staffMediator;

     @Autowired
    public StaffController(StaffService staffService, StaffMediator staffMediator) {
        this.staffService = staffService;
        this.staffMediator = staffMediator;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerStaff(@RequestBody StaffRegistrationRequest request) {
        System.out.println("[v0] >>> ENTERING REGISTER ENDPOINT");
        try {
            AuthResponse response = staffService.register(request);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            System.out.println("[v0] Register Error: " + e.getMessage());
            return new ResponseEntity<>(new ErrorResponse(e.getMessage()), HttpStatus.BAD_REQUEST);
        } catch (Exception e) {
            System.out.println("[v0] Register Unexpected Error: " + e.getMessage());
            e.printStackTrace();
            return new ResponseEntity<>(
                    new ErrorResponse("Registration Failed: " + e.getMessage()),
                    HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginStaff(@RequestBody StaffLoginRequest request) {
        System.out.println("[v0] >>> ENTERING LOGIN ENDPOINT");
        try {
            if (request.getEmail() == null || request.getPassword() == null) {
                throw new IllegalArgumentException("Email and password are required");
            }

            System.out.println("[v0] Login Request for: " + request.getEmail());
            AuthResponse response = staffService.login(request);
            System.out.println("[v0] Login Successful");
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            System.out.println("[v0] Login Error: " + e.getMessage());
            return new ResponseEntity<>(new ErrorResponse(e.getMessage()), HttpStatus.UNAUTHORIZED); // 401 for login failure
        } catch (Exception e) {
            System.out.println("[v0] Login Unexpected Error: " + e.getMessage());
            e.printStackTrace();
            return new ResponseEntity<>(
                    new ErrorResponse("Login Failed: " + e.getMessage()),
                    HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }


    // C: Create a new service (Christmas Party Night)
    @PostMapping("/services")
    public ResponseEntity<HotelService> createService(@RequestBody HotelService service) {
        HotelService created = staffMediator.createService(service);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // R: Read all services (Admin View)
    @GetMapping("/services")
    public ResponseEntity<List<HotelService>> getAllServices() {
        List<HotelService> services = staffMediator.getAllServices();
        return ResponseEntity.ok(services);
    }

    // R: Read a single service
    @GetMapping("/services/{id}")
    public ResponseEntity<HotelService> getServiceById(@PathVariable String id) {
        return staffMediator.getServiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // U: Update an existing service (e.g., change the price or validUntil date)
    @PutMapping("/services/{id}")
    public ResponseEntity<HotelService> updateService(@PathVariable String id, @RequestBody HotelService serviceDetails) {
        return staffMediator.updateService(id, serviceDetails)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // D: Delete a service (e.g., permanently remove an old offering)
    @DeleteMapping("/services/{id}")
    public ResponseEntity<Void> deleteService(@PathVariable String id) {
        if (staffMediator.deleteService(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}