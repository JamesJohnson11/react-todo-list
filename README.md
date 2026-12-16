# Barry's Todo List

## Project Description

Barry's Todo List is a responsive, user-friendly task management application built with React. It provides users with a centralized workspace for organizing daily responsibilities, managing tasks, and tracking productivity.

The application combines a modern dashboard interface with authentication, persistent task storage through a REST API, and flexible task organization tools.

Developed as part of the Code the Dream React course, this project demonstrates practical frontend software engineering concepts, including component-based architecture, state management, asynchronous API integration, responsive design, accessibility, and separation of concerns.

---

## Live Demo

---

## Features

### Task Management

- Create and add new todos.
- Edit existing todo titles.
- Mark todos as completed.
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
- Modern, card-based dashboard design.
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

### Mobile View

---

## Getting Started

Follow the instructions below to configure and run the application in your local development environment.

### Prerequisites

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

The Vite development proxy uses this environment variable to forward API requests to the backend server.

Do not commit sensitive environment configuration or authentication credentials to the repository.

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Navigate to the following address in your browser:

http://localhost:3001

The application should now be running locally with Vite's development server and hot module replacement enabled.

### Production Build

To generate an optimized production build, run:

```bash
npm run build
```

The generated application files will be placed in the `dist` directory.

To preview the production build locally, run:

```bash
npm run preview
```

Production deployment requires appropriate backend API routing and hosting configuration. The Vite development proxy alone does not provide production API routing.

---

## Available Scripts

The following npm scripts are available from the project's root directory.

| Command | Description |
|---|---|
| `npm install` | Installs the required project dependencies. |
| `npm run dev` | Starts the Vite development server with hot module replacement. |
| `npm run build` | Generates an optimized production build in the `dist` directory. |
| `npm run preview` | Serves the generated production build for local verification. |
| `npm run lint` | Runs ESLint to identify code quality issues and potential programming errors. |

It is recommended to run the linting and build commands before committing significant changes or deploying the application.

```bash
npm run lint
npm run build
```

---

## Design Decisions

### Visual Design

The application's interface follows a modern, minimalist dashboard design inspired by contemporary productivity and software-as-a-service applications.

The design prioritizes clarity, consistency, readability, and ease of use while minimizing unnecessary visual distractions.

A card-based layout separates task creation, task management, account information, and productivity statistics into distinct sections. This establishes a clear visual hierarchy and helps users navigate the application efficiently.

### Color Palette

The application uses a Deep Ocean Blue and Slate color palette to create a professional, cohesive appearance while improving visual accessibility.

| Design Element | Color | Hex Value |
|---|---|---|
| Primary | Deep Ocean Blue | `#0E7490` |
| Primary Hover | Dark Ocean Blue | `#155E75` |
| Primary Active | Deep Cyan | `#164E63` |
| Accent Background | Light Cyan | `#ECFEFF` |
| Application Background | Slate 50 | `#F8FAFC` |
| Card Background | White | `#FFFFFF` |
| Primary Text | Slate 900 | `#0F172A` |
| Secondary Text | Slate 600 | `#475569` |
| Input Borders | Slate 500 | `#64748B` |
| Decorative Borders | Slate 200 | `#E2E8F0` |
| Success | Emerald | `#047857` |
| Warning | Amber | `#B45309` |
| Error | Red | `#B91C1C` |

The primary color is intentionally darker than conventional cyan accents to improve contrast between interactive elements and their backgrounds.

White text on the selected primary color achieves a contrast ratio above the WCAG AA minimum requirement of 4.5:1 for normal-sized text.

### Responsive Design

The application follows a mobile-first responsive design approach using Tailwind CSS.

Responsive layouts are achieved through CSS Flexbox, CSS Grid, and Tailwind's responsive breakpoint utilities.

Form controls, navigation links, task lists, cards, and pagination controls adapt to different screen sizes while maintaining consistent spacing and usability.

The navigation bar spans the full width of the viewport, while the primary application content uses a centered, constrained layout to maintain readability on larger screens.

### Accessibility

Accessibility considerations are incorporated into the visual design and component structure.

These include:

- High-contrast text and interactive elements.
- Semantic HTML elements.
- Descriptive form labels.
- Accessible names for icon-based controls.
- Visible keyboard focus indicators.
- Keyboard-friendly navigation.
- Clearly distinguishable interactive states.
- Text and icon indicators that do not rely exclusively on color.
- Reduced-motion-conscious styling.

The application is designed with WCAG 2.2 AA accessibility requirements in mind, with continued testing and refinement planned.

### Reusable Design System

Tailwind CSS is used to establish a consistent, reusable design system across the application.

Semantic theme variables and reusable component styles help maintain consistency across buttons, form controls, cards, headings, and interactive states.

Centralizing styling decisions reduces duplication and makes future visual updates easier to implement.

### Application Architecture

The application follows a modular, component-based frontend architecture with feature-oriented organization and unidirectional data flow.

Responsibilities are separated across route-level pages, feature-specific components, shared components, authentication context, reducers, and utility functions.

Key architectural decisions include:

- **Component-Based Architecture:** Smaller, reusable React components improve maintainability and separation of concerns.
- **Centralized Authentication:** React Context provides shared authentication information and account-related operations.
- **Reducer-Based State Management:** React's `useReducer` manages task-related state transitions and application operations.
- **Local State Management:** React's `useState` manages component-specific interactions and controlled form inputs.
- **Client-Side Routing:** React Router provides navigation between public and protected application views.
- **Unidirectional Data Flow:** Data is passed through component props, while callbacks and reducer actions communicate state changes.
- **REST API Integration:** Asynchronous HTTP requests connect the frontend to persistent backend services.
- **Optimistic UI Updates:** Task changes are reflected immediately in the interface, with error handling and rollback mechanisms when API operations fail.
- **Debounced Search:** Search requests are delayed briefly to reduce unnecessary network traffic.

This architectural approach supports incremental development while avoiding unnecessary complexity for an application of this size.

---

## Future Improvements

The application provides a foundation for a more comprehensive personal productivity and task management platform.

Potential future improvements include:

### Enhanced Task Management

- Add the ability to delete individual todos.
- Allow completed tasks to be marked as active again.
- Introduce task priorities such as low, medium, and high.
- Add due dates and deadline tracking.
- Support task categories, labels, and tags.
- Introduce subtasks and task descriptions.
- Add bulk task management operations.
- Implement drag-and-drop task reordering.
- Support recurring tasks.

### Productivity and Analytics

- Introduce weekly and monthly productivity reports.
- Display historical task completion trends.
- Add interactive productivity charts.
- Support personalized productivity goals.
- Introduce calendar-based task management.

### User Experience

- Introduce a dark mode with an accessible color palette.
- Add toast notifications for successful operations and errors.
- Improve loading experiences with skeleton components.
- Introduce customizable user preferences.
- Add task reminders and notifications.
- Explore Progressive Web App (PWA) functionality and offline support.

### Security and Accessibility

- Expand schema-based input validation using Zod.
- Introduce HTML sanitization using DOMPurify where appropriate.
- Strengthen API response validation.
- Improve authentication session persistence and expiration handling.
- Conduct comprehensive WCAG 2.2 AA accessibility audits.
- Expand keyboard navigation and screen reader testing.

### Software Architecture and Code Quality

- Extract API communication into dedicated service modules.
- Introduce custom hooks to encapsulate reusable application logic.
- Further organize components using a feature-based architecture.
- Introduce TypeScript for improved type safety.
- Add automated unit and integration tests using Vitest and React Testing Library.
- Add end-to-end testing using Playwright.
- Establish a continuous integration and deployment pipeline using GitHub Actions.

---

## License

This project is intended to be released under the MIT License.

The MIT License permits others to use, copy, modify, and distribute the software, provided that the original copyright and license notices are retained.

See the [LICENSE](./LICENSE) file for the complete license information once added to the repository.

---

## Contact

Developed by **James Johnson**.

- **GitHub:** [JamesJohnson11](https://github.com/JamesJohnson11)
- **Project Repository:** [Barry's Todo List](https://github.com/JamesJohnson11/react-todo-list)

Feedback, suggestions, and constructive contributions are welcome. Please use the repository's Issues section to report bugs or suggest improvements.

---

## Acknowledgments

This project was developed as part of the Code the Dream React course.

Special thanks to Code the Dream, its instructors, mentors, and the open-source community for providing the educational resources, guidance, and technologies that made this project possible.
