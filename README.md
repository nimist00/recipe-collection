# The Recipe Book

## Project Overview

The Recipe Book os a web application developed using React, TypeScript and Vite. It allows users to browse, search, create, edit, delete and save their favourite recipes.

The Application uses a pastle pink and mauve design, with a simple and user-friendly interface. Users can view recipes information, ingredients, cooking instructions, prep time etc.

## Technologies Used

- React
- TypeScript
- Vite
- React Router
- Zustand
- CSS
- JSON
- Vitest
- React Testing Library
- Git and GitHub
- GitHub Pages

## Setup and Installation

### Prerequisites

Before installing the project, make sure you have:

- Node.js installed
- npm installed
- Git installed

## 1. Clone the repository

`git clone https://github.com/nimist00/recipe-collection.git`

## 2. Navigate to the project folder

`cd recipe-book`

## 3. Install dependencies

`npm install`

vite will provide a Local URL, usually:
`http://localhost:5173/`

Open this URL in your browser to use the application.

## Running the Application

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm install`     | Installs the project dependencies       |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Builds the application for production   |
| `npm run preview` | Previews the producton build            |
| `npm test`        | Runs the unit test                      |
| `npm run lint`    | Checks the code using ESLint            |
| `npm run deploy`  | Deploys the application to GitHub Pages |

## Implemented Features

### Recipe Managment (CRUD)

- Create new recipes
- View individual recipe details
- Edit existing recipes
- Display recipe images
- Store recipe information, inculding ingrediants, images and instructions

### Search and Filtering

- Search for recipes
- Filter recipes by category
- Browse the available recipe collection

### Authentication

- Stimulated user login
- Logout functionality
- Authentication state management
- Protected routes for restricted pages
- Token-based authentication concept

### Favourite Recipes

- Add recipes to favourite
- Removed recipes from favourites
- View saved recipes on a Favourite page
- Automatically remove deleted recipes from favourites

### User Interface

- Responsive layout for mobile and desktop
- Recipe cards with individual information
- Recipe details page
- Naviagation bar
- Footer
- Form validation and error messages
- Keyboard accessibility and visible focus indicators.

## Screenshots

Screenshots of the main application pages are included below

### 1. Home pages

![HomePage screenshot](screenshots/Screenshot 2026-12-26 192636.png)
The home page introduces the Recipe Book application.

### 2. Recipe Collection

![RecipePage screenshot](screenshots/Screenshot 2026-12-26 175241.png)
Displays the available recipes using reusable recipe cards.

### 3. Recipe Details

![RecipeDetails screenshot](screenshots/Screenshot 2026-12-26 180127.png)
Displays the selected recipe, including its ingredients, instructions and cooking information.

### 4. Add Recipe Form

![RecipeForm screenshot](screenshots/Screenshot 2026-12-26 192739.png)
Allows users to enter recipe information and add an image.

### 5. Login Page

![LoginPage screenshot](screenshots/Screenshot 2026-12-26 175254.png)
Allows users to access the application through simulated authentication.

### 6. Favourite Page

![FavouritePage screenshot](screenshots/Screenshot 2026-12-26 192722.png)
Displays recipes saved by the user.

### 7. Mobile Layout

![MobileLayout screenshot](screenshots/Screenshot 2026-12-26 192801.png)
Demonstrates the responsive design on a mobile screen.

### 8. Unit Testing

![UnitTesting screenshot](screenshots/Screenshot 2026-12-26 154514.png)
Shows the successful execution of the Vitest unit tests.

## JSON Data Structure

The application uses JSON data to store the intial collection of recipes.

An example is shown below:

```
{
  "id": 1
  "title": Tuna salad sandwich",
  "image": "data/images/tuna-sandwich.jpg",
  "description": "A classic tuna sandwich for lunch",
  "category": "Lunch",
  "prepTime": 10,
  "cookTime": 0,
  "servings": 2,
  "difficulty": "Easy",
  "ingredients": [
    "Tuna",
    "Bread",
    "Mayonnaise",
    "Lettuce"
  ],
  "instructions": [
    "Prepare the tuna mixture.",
    "Spread the mixture onto the bread.",
    "Add lettuce and serve."
  ],
}
```

### Explanation of the properties

| Property       | Description                  |
| -------------- | ---------------------------- |
| `id`           | Unique recipe identifier     |
| `title`        | Name of the recipe           |
| `image`        | Location of the recipe image |
| `description`  | Short recipe description     |
| `category`     | Recipe category              |
| `prepTime`     | Preparation time in minutes  |
| `cookTime`     | Cooking time in minutes      |
| `servings`     | Number of servings           |
| `difficulty`   | Difficulty level             |
| `ingredients`  | List of ingredients          |
| `instructions` | Cooking instructions         |

## Deployment

The application is intended to be deployed using GitHub Pages.
**Live application:** https://nimist00.github.io/recipe-collection/
**Github repository:** https://github.com/nimist00/recipe-collection.git

## Reflection

I chose the recipe collection because it allowed me to create an interactive application with different pages, forms and data manangement. One of the main challenges I encountered was implementing CRUD
and application data. I found it difficult to update and delete the recipes correctly. I fixed this issue by reviewing the service methods and making sure that the correct data was passed between components. Another challenge was implementing authentication and protected routes. I learned how to use Zustand to manage global authentication state and React Router to restrict access to pages. I also implemented a favourites feature, which helped me understand how shared state could be used across different components. I also learned about responsive design and accessibility. I used CSS media to adapt the layout to different screen sizes such as a mobile phone and added form labels, alternative image text and keyboard focus styling. If I had more time, I would add a real backend and database so that recipes are shared between users and devices. The token i stored in localStorage so that users stay logged in after a refresh. However, any malicious script running on the page through cross-site scripting (XSS) could read it. A real application should use secure HttpOnly cookies set by a server with tokens that expire. I would also implement a more secure authentication system using a backend. AI tools i used was Claude to explain certain programming concepts, errors and guidance. I also checked that i understood it. Overall, this improved my understanding of React components, TypeScript, states and routing.

## AI Usage Declaration

| Tool      | For what purpose                         | how much of the submitted code was influenced |
| --------- | ---------------------------------------- | --------------------------------------------- |
| Claude    | used to add the icon                     | only the icon was influenced                  |
| Claude    | fixed issue of uploading images in forms | Majority of the code in ImagePicker.tsx       |
| Grammarly | to check grammar and spelling            |                                               |
| Claude    | review my Zustand stores                 | 10% of code                                   |
