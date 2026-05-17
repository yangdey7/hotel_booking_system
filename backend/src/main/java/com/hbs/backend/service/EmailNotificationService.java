package com.hbs.backend.service;

import com.hbs.backend.model.Booking;
import com.sendgrid.Method;
import com.sendgrid.Request;
import com.sendgrid.Response;
import com.sendgrid.SendGrid;
import com.sendgrid.helpers.mail.Mail;
import com.sendgrid.helpers.mail.objects.Content;
import com.sendgrid.helpers.mail.objects.Email;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
@Slf4j
public class EmailNotificationService {

    private final SendGrid sendGrid;
    @Value("${sendgrid.from-email:no-reply@yourhotel.com}")
    private String fromEmail;

    public EmailNotificationService(SendGrid sendGrid) {
        this.sendGrid = sendGrid;
    }

    public void sendStatusChangeNotification(Booking booking) {
        String status = booking.getStatus();
        String subject;
        String body;

        switch (status) {
            case "PENDING":
                subject = "Your Booking Request is Pending Confirmation at HBS";
                body = "Hello " + booking.getGuestName() + ",<br><br>"
                        + "Thank you for choosing HBS! We have successfully received your booking request. "
                        + "Your reservation is currently PENDING confirmation by our team. "
                        + "We are working to finalize the details and will notify you with a second email as soon as your booking is officially confirmed or if any issues arise. "
                        + "We appreciate your patience and look forward to welcoming you soon!";
                break;

            case "CONFIRMED":
                subject = "Your HBS Booking is Confirmed! We Can't Wait to See You";
                body = "Hello " + booking.getGuestName() + ",<br><br>"
                        + "Great news! Your reservation at HBS has been CONFIRMED. "
                        + "All the details are set for your upcoming stay. You can look forward to a relaxing and memorable experience with us."
                        + "Please note your scheduled check-in date is: " + booking.getCheckInDate() + "."
                        + "<br><br>"
                        + "If you have any questions before your arrival, please do not hesitate to contact us. Safe travels!";
                break;

            case "CHECKED_IN":
                subject = "🛎Welcome to HBs! Enjoy Your Stay";
                body = "Hello " + booking.getGuestName() + ",<br><br>"
                        + "Welcome to HBS! We are delighted to confirm that you have been successfully CHECKED IN."
                        + "We hope you find everything to your satisfaction. Our entire staff is committed to ensuring you have a wonderful and comfortable stay."
                        + "<br><br>"
                        + "Should you require anything at all during your time with us, please contact the front desk by dialing 0. Enjoy your visit!";
                break;

            case "COMPLETED":
                subject = "Thank You for Staying with HBs!";
                body = "Hello " + booking.getGuestName() + ",<br><br>"
                        + "Your stay at HBS has been successfully **COMPLETED**. We truly hope you enjoyed your time and that your experience with us was exceptional."
                        + "Your business is greatly appreciated, and we look forward to having the pleasure of welcoming you back on your next visit."
                        + "<br><br>"
                        + "We hope to see you again soon!";
                break;

            case "CANCELED":
                subject = "Important: Your HBs Booking Has Been Cancelled";
                body = "Hello " + booking.getGuestName() + ",<br><br>"
                        + "This is to confirm that your reservation at **HBs** has been officially CANCELED as of " + booking.getUpdatedAt() + "."
                        + "We are sorry you won't be joining us this time. If any payment was made, please be assured that the refund process has been initiated according to our policy."
                        + "<br><br>"
                        + "We hope you will consider HBs for your future travel plans.";
                break;

            default:
                log.warn("Unknown booking status for email notification: {}", status);
                return;
        }

        sendEmail(booking.getGuestEmail(), subject, body);
    }

    public void sendPaymentConfirmationNotification(Booking booking) {
        String subject = "Payment Confirmed! Thank You.";
        String body = "Hello " + booking.getGuestName() + ",<br><br>"
                + "We have successfully received your payment for booking. Your total paid amount is " + booking.getTotalPrice() + "."
                + "<br><br>Your booking status is currently " + booking.getStatus() + "."
                + "<br><br>Thank you for choosing our hotel!";

        sendEmail(booking.getGuestEmail(), subject, body);
    }

    private void sendEmail(String toEmail, String subject, String body) {
        if (toEmail == null || toEmail.trim().isEmpty()) {
            log.error("Cannot send email: Recipient email is null or empty.");
            return;
        }

        Email from = new Email(fromEmail);
        Email to = new Email(toEmail);
        Content content = new Content("text/html", body);
        Mail mail = new Mail(from, subject, to, content);

        Request request = new Request();
        try {
            request.setMethod(Method.POST);
            request.setEndpoint("mail/send");
            request.setBody(mail.build());

            Response response = sendGrid.api(request);
            log.info("SendGrid email sent to {}. Status Code: {}", toEmail, response.getStatusCode());
            if (response.getStatusCode() >= 400) {
                log.error("SendGrid error body for {}: {}", toEmail, response.getBody());
            }

        } catch (IOException ex) {
            log.error("Error sending email via SendGrid to {}: {}", toEmail, ex.getMessage());
        }
    }
}