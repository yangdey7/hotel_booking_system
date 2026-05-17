package com.hbs.backend.service;

import com.hbs.backend.dto.AuthResponse;
import com.hbs.backend.dto.StaffLoginRequest;
import com.hbs.backend.dto.StaffRegistrationRequest;
import com.hbs.backend.model.Staff;
import com.hbs.backend.repository.StaffRepository;
import com.hbs.backend.util.JwtUtil;
import com.hbs.backend.util.PasswordValidator;
import org.mindrot.jbcrypt.BCrypt;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class StaffService {

    private final StaffRepository staffRepository;
    private final PasswordValidator passwordValidator;
    private final JwtUtil jwtUtil;

    @Autowired
    public StaffService(StaffRepository staffRepository, PasswordValidator passwordValidator, JwtUtil jwtUtil) {
        this.staffRepository = staffRepository;
        this.passwordValidator = passwordValidator;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(StaffRegistrationRequest request) {
        // Validation for Name to prevent NPE
        if (request.getName() == null) {
            throw new IllegalArgumentException("Name is required");
        }

        System.out.println("[v0] Service: Processing registration for " + request.getEmail());

        String validationError = passwordValidator.validatePassword(request.getPassword());
        if (validationError != null) {
            throw new IllegalArgumentException(validationError);
        }

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (staffRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("Staff with this email already exists.");
        }

        String hashedPassword = BCrypt.hashpw(request.getPassword(), BCrypt.gensalt());

        Staff staff = new Staff();
        staff.setName(request.getName().trim());
        staff.setEmail(normalizedEmail);
        staff.setPassword(hashedPassword);
        staff.setRole("STAFF");

        staffRepository.save(staff);
        String token = jwtUtil.generateToken(staff.getEmail(), staff.getRole());

        return new AuthResponse(token, staff.getEmail(), staff.getName(), staff.getRole());
    }

    public AuthResponse login(StaffLoginRequest request) {
        System.out.println("[v0] Service: Processing login for " + request.getEmail());

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        Optional<Staff> staffOpt = staffRepository.findByEmail(normalizedEmail);

        if (staffOpt.isEmpty()) {
            System.out.println("[v0] Login failed: User not found");
            throw new IllegalArgumentException("Invalid credentials");
        }

        Staff staff = staffOpt.get();

        if (!BCrypt.checkpw(request.getPassword(), staff.getPassword())) {
            System.out.println("[v0] Login failed: Wrong password");
            throw new IllegalArgumentException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(staff.getEmail(), staff.getRole());
        return new AuthResponse(token, staff.getEmail(), staff.getName(), staff.getRole());
    }
}
