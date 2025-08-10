# Login Application

This is a simple Angular + Node application that demonstrates user authentication and dashboard functionality.

## Features

- User login with email and password with Mock Users from backend 
- Dashboard view after successful login
- Protected routes for authenticated users
- Listings page displaying sample data
- Error handling and loading indicators
- Responsive UI with Angular Material

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or above recommended)
- [Angular CLI](https://angular.dev/tools/cli)

### Installation

Clone the repository and install dependencies:

```bash
git clone git@github.com:madhavi-morla/login-app.git

###FrontEnd:
cd /login-app/UI/login-app
npm install
```

### FrontEnd - Running the Application

Start the development server:
ng serve


Visit [http://localhost:4200] in your browser.

### Running Tests

To run unit tests:
ng test


## Project Structure

- `src/app/auth/` – Authentication service and login component
- `src/app/dashboard/` – Dashboard and listings components
- `src/app/dashboard/listings/` – Listings service and UI

## Technologies Used

- Angular 20
- Angular Material
- RxJS
- ngx-cookie-service

### Backend

Node.js + Express — serves mock APIs for the Login and listings.

cd /login-app/API/
npm install express cors jwtwebtoken helmet nodemon
node index.js/nodemon index.js

Test Users for Login:
admin@example.com, admin123
user@example.com, user123



