# Zoho Inventory App

This project is a simple Node.js application that uses Express to fetch and display contacts from the Zoho Inventory API.

## Project Structure

```
zoho-inventory-app
├── src
│   ├── server.js          # Entry point of the application
│   ├── routes
│   │   └── contacts.js    # Route for fetching contacts
│   ├── services
│   │   └── zohoApi.js     # Service for interacting with Zoho API
│   └── public
│       ├── index.html      # Frontend HTML page
│       └── styles.css      # Styles for the HTML page
├── package.json            # NPM configuration file
└── README.md               # Project documentation
```

## Instructions to Run the Project

1. Ensure you have Node.js installed on your machine.
2. Clone the repository or create the project structure as specified.
3. Navigate to the project directory in your terminal.
4. Run `npm install` to install the required dependencies.
5. Set your Zoho OAuth token in the `zohoApi.js` file.
6. Start the server by running `node src/server.js`.
7. Open your browser and navigate to `http://localhost:3000/public/index.html` to view the contacts list.