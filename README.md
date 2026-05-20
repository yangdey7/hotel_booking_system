Hotel Booking System: A Pattern-Driven Architecture

Members:
1.Tshering Yangden (12230066)
2.Tendey Zangmo (12230053)
3.Tirtha Kumari Tiwari (12230061)
4.Wangchen Thinley (12230093)

1. Project Overview and MotivationThis project presents a web-based Hotel Booking System (HBS) developed to provide a seamless, high-performance reservation experience for Guests and efficient management tools for Staff.

The core motivation was to address and overcome three critical architectural challenges commonly found in legacy booking systems through the strategic application of Object-Oriented Design Patterns:
- Complexity of State Management: Managed with the State Pattern.
- Tight Coupling of Components: Resolved using the Mediator Pattern.
- Inflexible Service Bundling: Solved by the Decorator Pattern.

2. Technology Stack
- Backend: Java with Spring Boot 
- Frontend: React (connected via REST API)
- Database: MongoDB (for flexible and scalable data storage) 
- Architecture: Three-Tier Architecture (Presentation, Business Logic, Data) with a Service-Oriented Style.

3. Core Functional Objectives
The system fulfills the following objectives:
- Real-Time Room Availability: Prevents overbooking and ensures accurate inventory display.
- Comprehensive Booking Lifecycle: Supports seamless state transitions (Pending -> Confirmed -> Checked-in -> Completed/Canceled).
- Instant Notifications: Automated alerts to guests upon status changes.
- Dynamic Service Addition: Flexible add/remove of services (breakfast, spa, etc.) with instant pricing updates.
- Optimized Performance: Utilizes lazy-loading for faster initial response times.

4. Design Patterns Implemented (Architectural Deep Dive)
The system leverages eight key patterns to ensure modularity, low coupling, and maintainability.

4.1. State Pattern 
- Goal: Simplify and manage complex booking state transitions.
- Implementation: The Booking object's behavior is delegated to separate State classes (eg., PendingState, ConfirmedState, CheckedInState, CanceledState).
- Benefit: Eliminates cumbersome if/else or switch conditional logic, providing a clean, auditable, and easily extendable workflow.
- ClassDiagram: ./assets/StateClassDiagram.png
![Class Diagram for State Pattern](assets/StateClassDiagram.png)

4.2. Mediator Pattern
- Goal: Reduce direct coupling by introducing a central communication hub.
- Implementation: A BookingMediator class coordinates interactions between key components like the Guest, RoomInventory, and PaymentProcessor.
- Benefit: Centralizes complex booking logic, making each subsystem easier to modify in isolation and improving maintainability.
- ClassDiagram: ./assets/MediatorClassDiagram.png 
![Class Diagram for Mediator Pattern](assets/MediatorClassDiagram.png)

4.3.  Factory Method 
- Goal: Define a standard, centralized interface for creating objects while letting subclasses or a specific factory class decide which class to instantiate.
- Implementation: A RoomServiceFactory is responsible for creating instances of room services. Specifically, it instantiates ProxyRoomService objects (which implement a common IRoomService interface).
- Benefit: The Controller (client) doesn't need to know the complex logic required to set up a service or a proxy; it just asks the Factory for an instance, new types of services can be added easily without modifying the client code and works seamlessly to inject the Proxy pattern during object creation, ensuring that the lazy-loading mechanism is correctly initialized every time a service is requested.
- ClassDiagram: ./assets/FactoryMethodClassDiagram.png
![Class Diagram for Factory Method Pattern](assets/FactoryMethodClassDiagram.png)

4.4. Observer Pattern
- Goal: Automatically notify guests/systems when a booking event occurs.
- Implementation: The Booking context acts as the Subject, and the GuestNotificationService acts as the Observer. A state change in the Booking subject automatically triggers a notification to the observer.
- Benefit: Decouples the notification mechanism from the booking logic and supports easy extension to other notification systems.
- ClassDiagram: ./assets/ObserverClassDiagram.png 
![Class Diagram for Observer Pattern](assets/ObserverClassDiagram.png)

4.5. Proxy Pattern (Virtual Proxy) 
- Goal: Improve performance and responsiveness by delaying the loading of heavy resources.
- Implementation: A Virtual Proxy represents each room's high-resolution image/data. When the user loads the room list, only lightweight details are shown. The heavy image is fetched only when the user clicks "View Details".
- Benefit: Faster initial page loading, reduced server load, and enhanced user experience via lazy loading.
- ClassDiagram: ./assets/ProxyClassDiagram.png
![Class Diagram for Proxy Pattern](assets/ProxyClassDiagram.png)

4.6. Decorator Pattern
- Goal: Add optional hotel services to a booking without changing the base room booking object.
- Implementation: BaseRoomBookingCost is wrapped by HotelServiceCostDecorator for each selected HotelService.
- Benefit: New add-on service pricing can be introduced without rewriting the booking total calculation.
- ClassDiagram: ./assets/DecoratorClassDiagram.svg
![Class Diagram for Decorator Pattern](assets/DecoratorClassDiagram.svg)

4.7. Strategy Pattern
- Goal: Support different room pricing rules without hard-coding pricing logic inside BookingService.
- Implementation: RoomPricingService selects a RoomPricingStrategy, such as StandardRoomPricingStrategy, WeekendRoomPricingStrategy, or SeasonalRoomPricingStrategy.
- Benefit: Seasonal, weekend, promotional, or member pricing can be added by introducing a new strategy class.
- ClassDiagram: ./assets/StrategyClassDiagram.svg
![Class Diagram for Strategy Pattern](assets/StrategyClassDiagram.svg)

4.8. Chain of Responsibility Pattern
- Goal: Split booking validation into independent validation steps.
- Implementation: BookingValidationChain passes the request through guest detail, date range, room availability, and service selection handlers.
- Benefit: Each validation rule can be changed or extended without turning BookingService into a large conditional block.
- ClassDiagram: ./assets/ChainOfResponsibilityClassDiagram.svg
![Class Diagram for Chain of Responsibility Pattern](assets/ChainOfResponsibilityClassDiagram.svg)

5. Installation and Setup

Follow these steps to get the system running locally:

5.1. Prerequisites
- Java Development Kit (JDK)
- Node.js and npm
- Git


5.2. Backend Setup (Spring Boot)

Clone the repository:
git clone https://gitlab.com/Yangdey/hbs_design_pattern.git
cd backend

Build and run the application:
./mvnw spring-boot:run

5.3. Frontend Setup (React)

Navigate to the frontend directory:
cd frontend

Install dependencies:
npm install

Start the React development server:
npm start

The application should open in your browser (usually at http://localhost:3000).

6. Workflow Diagrams

Guest Booking Workflow
This flowchart illustrates the primary user journey, showcasing the interplay of the design patterns:
- ./assets/GuestWorkFlow.png
![Guest Booking Workflow Diagram](assets/GuestWorkFlow.png)

Staff Booking Management Workflow

This diagram shows the staff-driven state transitions for a confirmed booking:
- ./assets/StaffWorkFlow.png
![Staff Booking Management Workflow Diagram](assets/StaffWorkFlow.png)
