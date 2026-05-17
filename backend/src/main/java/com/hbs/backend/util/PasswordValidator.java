package com.hbs.backend.util;

import org.springframework.stereotype.Component;

@Component
public class PasswordValidator {

    public String validatePassword(String password) {
        if (password == null || password.isEmpty()) {
            return "Password is required.";
        }

        if (password.length() < 8) {
            return "Password should be at least 8 characters long.";
        }

        boolean hasUpperCase = false;
        boolean hasLowerCase = false;
        boolean hasDigit = false;
        boolean hasSpecialChar = false;

        for (char c : password.toCharArray()) {
            if (Character.isUpperCase(c)) hasUpperCase = true;
            else if (Character.isLowerCase(c)) hasLowerCase = true;
            else if (Character.isDigit(c)) hasDigit = true;
            else if (!Character.isLetterOrDigit(c)) hasSpecialChar = true;
        }

        if (!hasUpperCase) {
            return "Password must contain at least one uppercase letter.";
        }
        if (!hasLowerCase) {
            return "Password must contain at least one lowercase letter.";
        }
        if (!hasDigit) {
            return "Password must contain at least one number.";
        }
        if (!hasSpecialChar) {
            return "Password must contain at least one special character (@, #, $, %, etc.).";
        }

        return null; // Valid password
    }
}
