# BokCitat
I have built a responsive web app for keeping track of your favorite books and quotes. This app has been built as a LIA application assignment.

Live app: https://bokcitat.netlify.app \
API: https://bokcitat-api-paul-gwhuhjaka9asbpgc.swedencentral-01.azurewebsites.net/api/health (gives "OK" when live) \
Note: The API runs on Azure´s free tier, which puts the app to sleep when it has been idle for a while. The first request can take up to a couple of minutes.
The app starts waking the API as soon as the page loads, and the login and register pages show a spinner and a message while they wait.

## Features
- Create an account and log in
- Add, edit, and delete books
- Collect quotes on the "Mina citat" page. Every new account starts with five quotes that you can edit, delete or add more quotes
- Switch between light mode and dark mode
- compatible with phone and computer responseivity

- Each user can only see their own books and quotes. The app itself is in swedish

## How i built it

| Part | What i used |
|---|---|
| Frontend | Angular 20, Bootstrap 5.3, Font Awesome |
| Backend | ASP.NET core web API on .NET9, Entity framwork core, SQLite |
| Login | JWT tokens, passwords hashed with ASP.NET core´s `PasswordHasher` |
| Hosting | NEtlify for the frontend, Azure app service for the API |

## Design Decisions
 Books and quotes belong to a user. At first I was not sure whether every user should see the same books. I decided that it makes more sense if your bookshelf is your own. The API reads the user id from the token and only returns that user's data. If you ask for someone else's book, you get 404 Not Found.

Five starter quotes. The assignment said the quotes page should show five quotes. I wanted new users to see something right away instead of an empty page, so every new account gets five quotes from real people. After that, the user is free to change them, delete them or add as many as they want.

Login that expires. A token is valid for two hours. If it runs out while you are using the app, the app notices the 401 answer from the API, logs you out and sends you to the login page, instead of just showing errors.

Colours in one place. For dark mode, I collected all colours as CSS variables at the top of styles.css, one set for light mode and one for dark mode. The theme button only switches an attribute on the `<html>` tag, and the rest of the page follows.

## Challenges and what i have learned
- Azure. My student subscription only allowed a few regions, and Azure Static Web Apps was not available in any of them. I moved the frontend to Netlify instead. I also learned that a deploy can say "Succeeded" without the new code actually running, and that it is worth checking with a real request afterwards.

- The sleeping server. The first time I tested the live site, login took about three minutes and looked broken. I fixed it in two ways: the login and register buttons now show a spinner and a message, and the app calls a small /api/health endpoint as soon as it loads, so the server starts waking up while you type.

- JWT. This was my first time building login with tokens. I learned how the token is created and signed in the backend, how the frontend stores it and sends it with every request, and why the signing key must never be in the repository.

- Angular signals. I used signals for state such as loading, errors and the theme, which made it easy to see what the page shows and when.

## Run locally
You need the .NET 9 SDK, Node.js 20.19 or later, and npm

### Backend
```bash
cd backend
dotnet run
```
The API starts on http://localhost:5175 and creates the SQLite database on the first run. You can browse the API documentation at http://localhost:5175/scalar

### Frontend
```bash
cd frontend
npm install
npx ng serve
```
open http://localhost:4200

## Future Improvments
- Use refresh tokens so you are not logged out after two hours
- Search and sorting, search and sort the book list by title, author or date
- Link a quote to the book it comes from

## Author
I´m Paul Ibrahim and i´m studying system development at Lernia YH. 