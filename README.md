# Chat Application

This is a Node.js chat application that allows users to communicate with each other in real-time. The application is built using Express.js and MongoDB, following a clean MVC architecture.

## Features

- User registration and authentication
- Create and manage chat rooms
- Send and receive messages in real-time
- Soft and hard delete options for users and messages
- Search functionality for users and messages

## Project Structure

```
chat-app
├── src
│   ├── app.js                  # Entry point of the application
│   ├── controllers             # Contains controllers for handling business logic
│   │   ├── userController.js   # User-related operations
│   │   ├── chatController.js    # Chat-related operations
│   │   └── messageController.js # Message-related operations
│   ├── routes                  # Contains route definitions
│   │   ├── index.js            # Main router
│   │   ├── userRoutes.js       # User routes
│   │   ├── chatRoutes.js       # Chat routes
│   │   └── messageRoutes.js    # Message routes
│   ├── models                  # Mongoose schemas
│   │   ├── userSchema.js       # User schema
│   │   ├── chatSchema.js       # Chat schema
│   │   └── messageSchema.js    # Message schema
│   ├── middleware              # Middleware functions
│   │   ├── auth.js             # Authentication middleware
│   │   └── validation.js       # Input validation middleware
│   ├── utils                   # Utility functions
│   │   ├── database.js         # Database connection logic
│   │   └── helpers.js          # Helper functions
│   └── socket                  # WebSocket handling
│       └── socketHandler.js     # Socket event handling
├── config                      # Configuration files
│   └── database.js             # Database configuration
├── package.json                # NPM configuration
├── .env.example                # Example environment variables
├── .gitignore                  # Git ignore file
└── README.md                   # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd chat-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and fill in the required environment variables.

4. Start the application:
   ```
   npm run dev
   ```

## Usage

- Access the API at `http://localhost:3000/api`
- Use tools like Postman or Insomnia to interact with the API endpoints.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.