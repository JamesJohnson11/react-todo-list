# React Todo List

## Project Description

This Todo List application is a responsive, user-friendly task management application built with React. It provides users with a centralized workspace for organizing daily responsibilities, managing tasks, and tracking productivity.

The application demonstrates practical frontend software engineering concepts, including component-based architecture, state management, asynchronous API integration, responsive design, accessibility, and separation of concerns.

---

## Live Demo
[Youtube Link](https://youtu.be/VeiXfuQE3ZE)

---

## Features

### Task Management

- Create and add new todos.
- Edit existing todo titles.
- Mark todos as completed.
- Delete individual todos with confirmation.
- View active and completed tasks.
- Search todos by title.
- Sort todos by title or creation date.
- Switch between ascending and descending sort orders.
- Navigate through todos using pagination.
- Persist task changes through backend API integration.

### Authentication and User Management

- User login and logout functionality.
- Centralized authentication state using the React Context API.
- Protected routes that restrict access to authenticated users.
- Automatic redirection for unauthenticated users.
- Cookie-based authentication with CSRF token integration.
- Personalized user profile.

### Productivity Tracking

- View total, active, and completed task counts.
- Monitor task completion percentages.
- Review outstanding tasks through the profile dashboard.

### User Experience and Accessibility

- Responsive layouts for desktop, tablet, and mobile devices.
- Consistent color palette and typography.
- Accessible form labels and interactive controls.
- High-contrast primary colors.
- Visible keyboard focus indicators.
- Loading indicators for asynchronous operations.
- Error messages and recovery options.
- Optimistic UI updates for responsive task interactions.
- Debounced search to reduce unnecessary API requests.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Component-based user interface development |
| JavaScript (ES6+) | Application logic and functionality |
| HTML5 | Semantic document structure |
| CSS3 | Styling and layout |
| Tailwind CSS | Responsive, utility-first styling and design system |
| React Router | Client-side routing and protected routes |
| React Context API | Centralized authentication state |
| React Hooks | Component state and lifecycle management |
| useReducer | Predictable task-related state management |
| Lucide React | Consistent, lightweight interface icons |
| Fetch API | Asynchronous backend communication |
| REST API | Authentication and persistent task management |
| Vite | Development server and production build tooling |
| ESLint | Static code analysis and code quality |
| npm | Dependency management |
| Git | Version control |
| GitHub | Source code hosting and repository management |

---

## Screenshots

### Desktop View

<img width="1728" height="963" alt="Screenshot 2026-12-16 at 2 33 17 AM" src="https://github.com/user-attachments/assets/6ff11eba-34e0-4efd-ac9b-32fd4ab46375" />
<img width="1728" height="1044" alt="Screenshot 2026-12-16 at 2 33 50 AM" src="https://github.com/user-attachments/assets/c6496722-80e8-4d0a-9360-fc5c2a71e813" />
<img width="1479" height="806" alt="Screenshot 2026-12-16 at 3 38 20 PM" src="https://github.com/user-attachments/assets/5f46c498-5570-4722-9da5-99faa94aef2a" />
<img width="1728" height="962" alt="Screenshot 2026-12-16 at 2 34 41 AM" src="https://github.com/user-attachments/assets/08424644-f304-4692-b25f-d6ddce5def4c" />



### Mobile View
<img width="433" height="896" alt="Screenshot 2026-12-16 at 2 37 01 AM" src="https://github.com/user-attachments/assets/0c33b9d4-fe9b-477f-9791-1a0bce99394b" />
<img width="429" height="889" alt="Screenshot 2026-12-16 at 2 37 24 AM" src="https://github.com/user-attachments/assets/88a925fc-063e-40c3-9937-51c9a4966f93" />
<img width="432" height="745" alt="Screenshot 2026-12-16 at 3 39 43 PM" src="https://github.com/user-attachments/assets/aa367d68-dfe1-4e15-9df3-9f95b3e720af" />
<img width="433" height="747" alt="Screenshot 2026-12-16 at 3 41 18 PM" src="https://github.com/user-attachments/assets/f79546a0-a286-4d6b-bfc7-a9b779d317f8" />
<img width="431" height="897" alt="Screenshot 2026-12-16 at 2 38 41 AM" src="https://github.com/user-attachments/assets/e8bd0f56-1dd9-4464-af53-581dc28fe573" />

---

## Getting Started
Before getting started, ensure that the following tools are installed:

- Node.js — a supported LTS version compatible with the project's Vite version
- npm — included with Node.js
- Git
- A modern web browser
- Access to the backend API provided for the application
- Valid application login credentials

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/JamesJohnson11/react-todo-list.git
```

**2. Navigate to the project directory**

```bash
cd react-todo-list
```

**3. Install the project dependencies**

```bash
npm install
```

**4. Configure the environment variables**

Create a `.env.local` file in the root directory of the project.

Add the backend API target:

```env
VITE_TARGET=https://your-backend-api-url
```

Replace the example URL with the backend API address provided for the project.

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Navigate to the following address in your browser:

http://localhost:3001

The application should now be running locally with Vite's development server and hot module replacement enabled.

## Available Scripts

The following npm scripts are available from the project's root directory.

| Command | Description |
|---|---|
| `npm install` | Installs the required project dependencies. |
| `npm run dev` | Starts the Vite development server with hot module replacement. |
| `npm run build` | Generates an optimized production build in the `dist` directory. |
| `npm run preview` | Serves the generated production build for local verification. |
| `npm run lint` | Runs ESLint to identify code quality issues and potential programming errors. |

---

## Design Decisions

### Visual Design

The design prioritizes clarity, consistency, readability, and ease of use while minimizing unnecessary visual distractions.


### Color Palette

The application uses a Deep Ocean Blue and Slate color palette to create a professional, cohesive appearance while improving visual accessibility.

### Responsive Design

The application follows a mobile first responsive design approach using Tailwind CSS.

### Accessibility

Accessibility considerations are incorporated into the visual design and component structure.

These include:

- High-contrast text and interactive elements.
- Semantic HTML elements.
- Descriptive form labels.
- Accessible names for icon-based controls.
- Visible keyboard focus indicators.
- Keyboard-friendly navigation.


### Reusable Design System

I chose Tailwind CSS to establish a consistent, reusable design system across the application.


### Application Architecture

- **Component-Based Architecture:** Smaller, reusable React components improve maintainability and separation of concerns.
- **Centralized Authentication:** React Context provides shared authentication information and account-related operations.
- **Reducer-Based State Management:** React's `useReducer` manages task-related state transitions and application operations.
- **Local State Management:** React's `useState` manages component-specific interactions and controlled form inputs.
- **Client-Side Routing:** React Router provides navigation between public and protected application views.
- **REST API Integration:** Asynchronous HTTP requests connect the frontend to persistent backend services.
- **Optimistic UI Updates:** Task changes are reflected immediately in the interface, with error handling and rollback mechanisms when API operations fail.
- **Debounced Search:** Search requests are delayed briefly to reduce unnecessary network traffic.

---

## Future Improvements

Potential future improvements include:

- Allow completed tasks to be marked as active again.
- Introduce task priorities such as low, medium, and high.
- Implement drag-and-drop task reordering.
- Display historical task completion trends.
- Introduce a dark mode with an accessible color palette.
- Adding unit and integration tests


---

## License

This project is intended to be released under the MIT License.

The MIT License permits others to use, copy, modify, and distribute the software, provided that the original copyright and license notices are retained.

See the [LICENSE](./LICENSE) file for the complete license information once added to the repository.

---

## Contact

Developed by **Barry Johnson**.

- **GitHub:** [JamesJohnson11](https://github.com/JamesJohnson11)
- **Project Repository:** [Barry's Todo List](https://github.com/JamesJohnson11/react-todo-list)
- **LinkedIn:** [Barry Johnson](https://www.linkedin.com/in/barryjjohnson11/)

Feedback, suggestions, and constructive contributions are welcome. Please use the repository's Issues section to report bugs or suggest improvements.
