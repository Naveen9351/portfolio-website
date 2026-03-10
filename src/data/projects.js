export const projectData = [
  {
    id: "prohirey",
    title: "ProHirey AI Platform",
    description: "AI Powered Hiring platform with resume parsing, automated scoring, and collaborative hiring workflows.",
    stack: ["MERN Stack", "OpenAI", "WebRTC", "Socket.IO"],
    github: "#",
    demo: "http://prohirey.com",
    problem: "Recruiting teams were overwhelmed with low-quality resumes, and manually scoring candidates was time-consuming and prone to human bias.",
    solution: "I built ProHirey, a MERN-based platform that uses OpenAI's GPT models to parse resume data and automatically score candidates based on job descriptions.",
    features: [
      "AI-driven resume parsing with 95% accuracy",
      "Automated candidate scoring and ranking",
      "Real-time interview scheduling with Google Calendar integration",
      "B2B dashboard for recruiter collaboration"
    ],
    architecture: "The application follows a micro-service architecture using Node.js/Express for the backend and React/Redux for the frontend. Redis is used for job queuing to handle heavy OpenAI API requests."
  },
  {
    id: "tasks-app",
    title: "Task Management App",
    description: "Modern task tracker with nested tasks, team collaboration, and a real-time notification system.",
    stack: ["React", "Node.js", "MongoDB", "Express"],
    github: "https://github.com/Naveen9351/tasks",
    beGithub: "https://github.com/Naveen9351/task-be",
    demo: "https://tasks-tau-one.vercel.app/",
    problem: "Managing complex team tasks with multiple sub-tasks often leads to confusion and missed deadlines without a structured hierarchy.",
    solution: "Developed a hierarchical task management system that allows infinite nesting of tasks and real-time updates for team members.",
    features: [
      "Infinite nested sub-tasks",
      "Real-time collaboration via WebSockets",
      "Role-based access control (RBAC)",
      "Automated progress tracking"
    ],
    architecture: "Built with the MERN stack using specialized recursive algorithms for task nesting and Socket.io for real-time synchronization."
  },
  {
    id: "flow-nav",
    title: "Flow.Nav",
    description: "Interactive visual diagram builder for engineering workflows. Features drag-and-drop, export-to-PDF, and custom node styling.",
    stack: ["React", "ReactFlow", "Zustand", "jspdf"],
    github: "https://github.com/Naveen9351/Flow.Nav",
    demo: "https://flow-nav-one.vercel.app/",
    problem: "Engineers needed a way to visualize complex workflows quickly without heavy tools like Visio or Lucidchart.",
    solution: "Created a lightweight, browser-based diagramming tool that allows engineers to build and export technical flows in seconds.",
    features: [
      "Custom node and edge styling",
      "Export to PDF and SVG",
      "Auto-layout optimization",
      "Cloud state persistence"
    ],
    architecture: "Leverages ReactFlow for the canvas engine and Zustand for ultra-fast, shallow state management."
  },
  {
    id: "cafe-app",
    title: "Cafe Management",
    description: "Full stack MERN application with QR based ordering, real-time Kitchen Display System, and automated invoicing.",
    stack: ["React", "Express", "Node.js", "MongoDB", "Socket.IO"],
    github: "https://github.com/Naveen9351/Cafe-Application-FE",
    beGithub: "https://github.com/Naveen9351/Cafe-Application-BE",
    demo: "https://cafe-application-fe.vercel.app/",
    problem: "Small cafes struggle with manual peak-hour order management and kitchen miscommunications.",
    solution: "A digital-first cafe system that digitizes the entire lifecycle from QR ordering to automated KDS (Kitchen Display System).",
    features: [
      "Dynamic QR menu generation",
      "Kitchen Display System (KDS)",
      "Automated GST invoicing",
      "Inventory alerts"
    ],
    architecture: "Uses a centralized event bus with Socket.io to ensure zero-latency communication between the customer and the kitchen."
  },
  {
    id: "localmarket-nest",
    title: "LocalMarketNest",
    description: "A hyper-local marketplace platform connecting users with local vendors. Features complex vendor portals and real-time inventory tracking.",
    stack: ["React", "Express", "Node.js", "MongoDB", "Redux"],
    github: "https://github.com/Naveen9351/LocalMarketNest_FE",
    beGithub: "https://github.com/Naveen9351/LocalMarketNest_BE",
    demo: "#",
    problem: "Local vendors lack the digital reach to compete with large e-commerce giants, losing their neighborhood market share.",
    solution: "LocalMarketNest provides a specialized platform that mimics local market dynamics while offering modern digital convenience.",
    features: [
      "Hyper-local vendor searching",
      "Vendor-specific inventory management",
      "Bidding system for bulk orders",
      "Delivery partner integration"
    ],
    architecture: "Designed with a high-performance MongoDB schema optimized for geo-spatial queries and complex aggregation pipelines."
  },
  {
     id: "weather-app",
     title: "Weather WebApp",
     description: "A sleek weather forecasting application with real-time API integration and dynamic weather-based backgrounds.",
     stack: ["React", "OpenWeatherMap API", "Framer Motion"],
     github: "https://github.com/Naveen9351/weather-webApp",
     demo: "#",
     problem: "Most weather apps are cluttered and lack an immersive experience that represents the current atmosphere.",
     solution: "A minimal, aesthetically pleasing weather app that uses real-time data to drive visual thematic changes in the UI.",
     features: [
       "Real-time global weather search",
       "7-day detailed forecasting",
       "Dynamic UI themes based on weather",
       "GPS-based local auto-detect"
     ],
     architecture: "Built using React with heavy focus on clean API integration and custom Framer Motion transitions for thematic changes."
  },
  {
    id: "hotel-booking",
    title: "HotelBooking System",
    description: "Comprehensive travel enterprise platform for managing property reservations with dynamic pricing.",
    stack: ["React", "Express Stack", "MongoDB", "Stripe"],
    github: "https://github.com/Naveen9351/HotelBooking",
    demo: "#",
    problem: "Property managers need a centralized system to handle multiple hotel listings and dynamic seasonal pricing.",
    solution: "Developed a robust enterprise solution for hospitality management with integrated payment processing and booking calendars.",
    features: [
      "Dynamic price calculation engine",
      "Stripe payment integration",
      "Property management dashboard",
      "Comprehensive search filters"
    ],
    architecture: "A monorepo setup featuring an Express server with robust validation and a React frontend with complex calendar UI logic."
  }
];
