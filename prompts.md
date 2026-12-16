
Prompt 1:
Check config/db.ts for a successful MongoDB connection.

Prompt 2:
Where to call connectDB()? Inside app.listen() or outside in server.ts.

Prompt 3:
Implement user middleware (route middleware) for user login authorization with Express types.

Prompt 4:
Why does npm run build create a dist/ folder? Do I need to run it manually every time?


Authentication and authorization

Prompt 5:
How does bcrypt.compare() work during user login?

Prompt 6:
How to generate a JWT secret? Can I use any random string containing numbers and characters?

Prompt 7:
Explain how JWT authentication works from login to accessing protected routes.

Prompt 8:
While checking from Postman, is cookie authentication possible? Or should I use Bearer Token for now?

Prompt 9:
Can I authenticate using both cookies and Authorization Bearer tokens in the same middleware?

Prompt 10:
Why do we need cookie-parser? How does req.cookies.jwt retrieve the token?

Prompt 11:
How to implement admin authorization separately from user authentication using role-based access control?


Event management and validation

Prompt 12:
How should I design the Event schema? Explain totalSeats and seats and how they should work together.

Prompt 13:
If I use min: 0 in Mongoose, will it prevent negative values during event creation and updates?


Prompt 14:
How to implement PATCH functionality using eventSchema.partial()?

Prompt 15:
How should I implement event search by name, venue, category, date range, and price range using req.query?

Prompt 16:
Should the dynamic MongoDB filter be created in a separate file or directly inside the controller?



Booking and cancellation

Prompt 17:
How should I design a separate Booking model? Do I need to store booking IDs inside the User model?

Prompt 18:
How to decrease available seats when a user books multiple tickets?

Prompt 19:
Why should I use MongoDB transactions for booking? Explain ACID properties with a practical example.

Prompt 20:
How does findOneAndUpdate() work with $inc when booking tickets?

Prompt 21:
If a user books the same event twice, should I create two separate Booking documents or update the existing one?

Prompt 22:
How to implement booking cancellation so that only the user who created the booking can cancel it?

Prompt 23:
When a booking is cancelled, should I delete the Booking document or just update its status and restore available seats?

Prompt 24:
What is the difference between req.params.eventId and const { eventId } = req.params? Do both fulfill the same purpose?


Frontend integration and Git

Prompt 25:
How should I configure the Vite proxy to connect the React frontend with my Express backend?

Prompt 26:
Can I initialize Git at the root folder and maintain a single .gitignore for both frontend and backend?


====================================================================================================

Note: I haven't previously followed a formal Test-Driven Development (TDD) workflow in my personal projects. However, I understand the Red-Green-Refactor cycle and am currently learning to apply it to my Event Ticket Booking System assessment. I'm interested in improving my testing practices and writing reliable, maintainable backend code.

----------------------------------------------- Md Ajmal Hussain ----------------------------------------------------