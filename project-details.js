const PROJECT_DETAILS = {
  /* ---------------------------------------------
       PRINTORDER
    --------------------------------------------- */

  printorder: {
    id: "printorder",

    title: "PrintOrder",

    subtitle:
      "A client-server self-service document printing platform designed around Privacy by Design for print shops.",

    category: "WEB PLATFORM",

    tags: ["Web Application", "Desktop Software", "Full Stack"],

    overview: [
      "PrintOrder is a self-service document printing platform that lets customers upload documents and configure print jobs in their own browser without creating an account. It was developed as my undergraduate thesis in the Informatics Engineering program at Sam Ratulangi University.",
      "The platform connects a customer web interface, partner portal, admin portal, and centralized server to a Windows desktop client that print shop operators use to send jobs to local printers.",
    ],

    problem: [
      "In a survey of 42 customers and 6 print shop operators, 90.5% of customers and all participating businesses primarily used WhatsApp to send documents. Also, 66.7% of businesses reported that customer files commonly remained on shop devices without a dedicated deletion procedure.",
      "This workflow gives operators direct access to customer documents before printing and can leave files in downloads, message history, or other shop device storage.",
    ],

    solution: [
      "PrintOrder uses a client-server architecture and Privacy by Design approach to separate customer document uploads from print execution by shop operators.",
      "PDF and image documents are temporarily stored as randomly named binary files on the server and as Job ID/GUID-based temporary files in the client. Word and PowerPoint documents are converted to PDF. Files are removed at the application level after printing completes (EndPrint), validation fails, a job is interrupted, or a session ends.",
      "The system followed an Evolutionary Prototyping process, from interface design in v0.1.0 to an initial functional implementation in v0.2.0 and refinements in v0.3.0, designated as release v1.0.0. Customer-to-shop payments and hardware-level forensic deletion (secure overwrite/erase) are outside the release scope.",
    ],

    features: [
      {
        title: "Self-Service Print Session & Document Preview",
        description:
          "Customers sign in with an alias without registering, find and confirm a shop by code or QR scan, upload documents, preview them, configure print settings, and view an estimated cost.",
      },

      {
        title: "Status Tracking & Job Management",
        description:
          "Customers can track print job status in real time, cancel jobs that have not yet been processed, download print receipts, and end a session to trigger temporary file cleanup.",
      },

      {
        title: "Windows Desktop Client",
        description:
          "The client pairs with a partner account, detects local printers and SumatraPDF for silent printing, displays status and notifications, and supports searching, filtering, printing, rejecting, and retrying jobs.",
      },

      { 
        title: "Partner Web Portal",
        description:
          "The portal provides an overview, billing and order history, shop and QR settings, services and pricing, account/PIN management, help, and a client download link.",
      },

      {
        title: "Admin Portal & Audit Log",
        description:
          "Administrators can monitor operations, manually verify partner payment receipts, manage plans and coupons, and review audit logs without accessing document contents.",
      },
    ],

    contributions: [
      "Designed requirements, the client-server architecture, UML diagrams, ERD, and interfaces from prototype v0.1.0 through release v1.0.0 using Evolutionary Prototyping.",
      "Developed the server and customer, partner, and admin web portals using Node.js, PostgreSQL, and WebSocket, and deployed them to an Ubuntu VPS.",
      "Developed a .NET/C# Windows desktop client integrated with SumatraPDF for silent printing, real-time notifications, and temporary file cleanup.",
      "Conducted user research, Black Box Testing (63 of 63 scenarios passed in v0.3.0), surface-level file recovery checks with Recuva, and User Acceptance Testing with 22 respondents (average score: 4.44, rated very good).",
    ],

    technologies: [
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },

      {
        name: "Node.js",
        icon: "https://cdn.simpleicons.org/nodedotjs/339933",
      },

      {
        name: ".NET",
        icon: "https://cdn.simpleicons.org/dotnet/512BD4",
      },

      {
        name: "PostgreSQL",
        icon: "https://cdn.simpleicons.org/postgresql/4169E1",
      },
    ],

    gallery: [
      {
        src: "assets/proj-printorder.webp",
        caption: "PrintOrder platform interface",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/PrintOrder",
      demo: "https://printorder.web.id",
    },
  },

  /* ---------------------------------------------
       BOOK ROOM
    --------------------------------------------- */

  bookroom: {
    id: "bookroom",

    title: "PLN Booking Room System",

    subtitle:
      "An internal room booking web app with a visual timeline, approval workflow, and admin management.",

    category: "WEB PLATFORM",

    tags: ["Web Application", "Internship Project"],

    overview: [
      "PLN Booking Room System is a room booking management web app developed as an internship project at PT PLN (Persero).",
      "The system helps employees check room availability and submit booking requests through a managed approval workflow.",
    ],

    problem: [
      "Manual room scheduling and booking require clear visibility into availability and a structured approval process for administrators.",
    ],

    solution: [
      "Built with PHP 8, MySQL, and Bootstrap 5 for an Apache/XAMPP environment, the web app provides a room timeline, approval workflow, and admin panel.",
      "Initial setup uses the book_room database, imports book_room.sql, and requires configuring config.php and .env. Further implementation details are documented in docs/manual.md.",
    ],

    features: [
      {
        title: "Visual Room Timeline",
        description:
          "Displays room schedules and availability visually so employees can check time slots before booking.",
      },
      {
        title: "Booking Approval Workflow",
        description:
          "Routes room booking requests through an approval process.",
      },
      {
        title: "Admin CRUD Panel",
        description:
          "Provides an admin interface for managing core data and operations.",
      },
      {
        title: "Responsive Design",
        description:
          "Adapts the interface layout for different screen sizes.",
      },
      {
        title: "Booking Notifications",
        description:
          "Provides notifications about booking activity; the technical mechanism is not specified in the README.",
      },
    ],

    contributions: [
      "Developed the room booking web app, including its timeline, approval workflow, and admin panel, during an internship at PT PLN (Persero).",
      "Prepared initial usage documentation and repository guides in README.md and docs/manual.md.",
    ],

    technologies: [
      { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      {
        name: "Bootstrap",
        icon: "https://cdn.simpleicons.org/bootstrap/7952B3",
      },
    ],

    gallery: [
      {
        src: "assets/proj-book.webp",
        caption: "Room booking timeline and form",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/book-room",
      demo: "",
    },
  },

  /* ---------------------------------------------
       HALL CONFIG
    --------------------------------------------- */

  aclapboard: {
    id: "ac-lapboard",

    title: "Assetto Corsa Lap Board",

    subtitle:
      "An Astro-based Assetto Corsa lap time archive template automatically updated from personalbest.ini through GitHub Actions.",

    category: "WEB PLATFORM",

    tags: ["Web Application", "Open Source Template", "Sim Racing"],

    overview: [
      "ac-lapboard is a public Assetto Corsa lap time archive that reads data directly from personalbest.ini and can be used as a standalone template.",
      "Lap updates are processed automatically through GitHub Actions and hosted on GitHub Pages, without requiring a background app to run while playing.",
    ],

    problem: [
      "Personal Assetto Corsa lap times are stored locally in personalbest.ini, making them difficult to share, archive, or track publicly without setting up a paid server.",
    ],

    solution: [
      "Combines an Astro static site, Tailwind CSS, and an INI conversion script with GitHub Actions to rebuild and deploy the lap archive whenever data is updated.",
      "Includes the LapUpdater companion utility (.NET 8) and batch scripts (reconvert-lap.bat and update-from-template.bat) to help users upload data and pull template updates.",
    ],

    features: [
      {
        title: "personalbest.ini Lap Archive",
        description:
          "Reads lap times from personalbest.ini, including modded tracks and cars, with delta times compared to the previous lap.",
      },
      {
        title: "Automated GitHub Actions & Pages Pipeline",
        description:
          "Converts the data and automatically deploys the site after a push or commit to the repository.",
      },
      {
        title: "Configuration & Companion Utilities",
        description:
          "Supports input device settings in src/data/config.json, local conversion with npm run laps:convert, and updates through the .NET 8 LapUpdater app.",
      },
    ],

    contributions: [
        "Designed and developed the Astro, JavaScript, and CSS web template for an Assetto Corsa lap archive (178 commits in the repository).",
        "Built the .NET 8 LapUpdater companion app so users can update their lap times without manually editing files.",
        "Created the GitHub Actions workflow, batch conversion and sync scripts, README documentation, and template releases."
    ],

    technologies: [
      { name: "Astro", icon: "https://cdn.simpleicons.org/astro/BC52EE" },
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      { name: "CSS3", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
      },
      { name: ".NET 8", icon: "https://cdn.simpleicons.org/dotnet/512BD4" },
      {
        name: "GitHub Actions",
        icon: "https://cdn.simpleicons.org/githubactions/2088FF",
      },
    ],

    gallery: [
      {
        src: "assets/proj-laparchive.webp",
        caption: "Assetto Corsa lap archive",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/ac-lapboard",
      demo: "https://yeftakun.github.io/ac-lapboard/",
    },
  },

  gamepadtweaks: {
    id: "gamepadtweaks",
    title: "GamepadTweaks",
    subtitle:
      "CSP script and in-game app for tuning trigger response and controller vibration in Assetto Corsa.",
    category: "IN-GAME TOOL",
    tags: ["Gamepad Tuning", "Lua / Custom Shaders Patch"],

    overview: [
      "GamepadTweaks is designed for Assetto Corsa players who use a gamepad and want to fine-tune the response of the Right Trigger (throttle) and Left Trigger (brake).",
      "The project consists of a Gamepad FX script and an in-game UI app for tuning triggers, viewing processed signals, and configuring vibration feedback.",
    ],

    problem: [
      "This project addresses the need to reduce noise around the trigger resting position and customize input response. The README also notes the need to limit brake output on cars that do not provide a built-in brake force setting.",
    ],

    solution: [
      "The script processes trigger input through hysteresis, smoothing with an adjustable time constant, and a response curve. For the Left Trigger (brake), a maximum output limit is available after the sensitivity curve is applied.",
      "The in-game app provides controls for these settings and a preview from the raw signal to the final processed signal. Settings are saved as an INI configuration, with export and import options.",
      "Vibration Manager adjusts intensity and motor routing for both the game's built-in vibration effects and trigger vibration indicators.",
    ],

    features: [
      {
        title: "Trigger Input Calibration",
        description:
          "Adjust hysteresis thresholds to reduce sensitivity to small inputs at the resting position, smoothing to soften input changes, and a sensitivity curve to shape throttle or brake response.",
      },
      {
        title: "Brake Output Limit",
        description:
          "Set the Left Trigger (brake) output limit from 0–100% after the sensitivity curve; this setting is only available for the brake.",
      },
      {
        title: "Signal Preview",
        description:
          "View Raw Input, Trigger Input, Trigger Smooth, Trigger Sensitivity, and Processed Signal for the selected trigger.",
      },
      {
        title: "Vibration Manager",
        description:
          "Configure intensity and motor routing for tire slip, kerbs/road, ABS, collisions, G-force, off-road, engine RPM, and gearshift effects.",
      },
      {
        title: "Trigger Vibration Indicator",
        description:
          "Configure the mode, motor, and vibration level to provide feedback when trigger input is received.",
      },
      {
        title: "Configuration Import and Export",
        description:
          "Export or import settings via the gamepad_tweaks_export.ini file.",
      },
    ],

    contributions: [
      "Developed and maintained the repository as the project author; the manifest lists Yefta as the author, and the commit history records changes to the FX script and UI app.",
      "Built trigger signal processing, vibration effect controls and mixing, configuration UI, telemetry preview, and the configuration import/export workflow.",
    ],

    technologies: [
      { name: "Lua", icon: "" },
      { name: "Custom Shaders Patch (CSP)", icon: "" },
      { name: "INI configuration", icon: "" },
    ],

    gallery: [],

    links: {
      github: "https://github.com/yeftakun/GamepadTweaks",
      demo: "",
      download:
        "https://www.overtake.gg/downloads/gamepad-tweaks-hall-trigger-deadzone-fix-haptic-feedback.86222/",
    },
  },

  acdisplayunit: {
    id: "ac-display-unit",
    title: "AC Display Unit",
    subtitle:
      "A customizable Assetto Corsa telemetry dashboard displayed in a browser on a second screen.",
    category: "DESKTOP SOFTWARE / WEB APPLICATION",
    tags: ["Telemetry HUD", "Full Stack Development", "Windows Application"],

    overview: [
      "AC Display Unit is an Assetto Corsa telemetry dashboard. Users can open it in a browser on a laptop, phone, or second screen, then arrange widgets around the information they want to monitor.",
      "The project includes a dashboard and editor frontend, a local backend that connects Assetto Corsa data to the browser, and a Windows launcher for running services and configuring CSP integration.",
    ],

    problem: [
      "The project presents a way to keep important driving information in a clearly visible area, including on a separate screen. The layout editor lets users choose and arrange the data they need; the documentation does not describe the previous workflow in more detail.",
    ],

    solution: [
      "A .NET collector reads Assetto Corsa's built-in shared memory and sends telemetry to a local backend. The backend streams snapshots to the browser display using Server-Sent Events (SSE).",
      "A Python CSP app bridge supplements the telemetry with data such as ABS and TC intervention status. The bridge writes patches to a local file, which the backend combines with collector data; stale patches are no longer used.",
      "The frontend provides Display and Editor pages. Users can adjust widget position, size, color, layer, and properties, save layout profiles, or import and export them as JSON.",
      "The Windows launcher starts the backend and collector, provides service controls, and helps install the CSP bridge into a selected Assetto Corsa folder. The display can be opened on other devices over the local network.",
    ],

    features: [
      {
        title: "Browser Telemetry Dashboard",
        description:
          "Displays speed, gear, RPM, lap time, fuel, DRS status, engine temperature, tire pressure, and G-force through widgets.",
      },
      {
        title: "HUD Layout Editor",
        description:
          "Adjust widget position and size, colors, fonts, and layer order. Supports undo/redo, profile saving, and JSON layout import/export.",
      },
      {
        title: "Real-Time Telemetry",
        description:
          "The collector sends Assetto Corsa data to the backend, which forwards updates to the browser display through SSE.",
      },
      {
        title: "CSP Integration",
        description:
          "A Python bridge reads additional data from the CSP API, including ABS/TC intervention status, and sends it as telemetry patches.",
      },
      {
        title: "Windows Launcher",
        description:
          "Manages the backend and collector with start, stop, and restart controls; opens Home or Display; and lets users select the Assetto Corsa folder to install or update the bridge.",
      },
      {
        title: "Local Network Access",
        description:
          "Opens the dashboard on a phone or another screen connected to the same Wi-Fi network as the PC running the app, with suitable firewall configuration.",
      },
    ],

    contributions: [
      "Developed the React and TypeScript frontend, including the dashboard, layout editor, widget components, and telemetry synchronization.",
      "Developed the local backend for profile APIs, telemetry ingestion and merging, and SSE broadcasting.",
      "Developed the .NET collector for Assetto Corsa shared memory, the Python CSP bridge, and the Windows launcher for running services and managing bridge installation.",
      "Prepared build and packaging pipelines to combine the frontend, backend, collector, bridge, and launcher into a Windows bundle.",
    ],

    technologies: [
      { name: "React", icon: "" },
      { name: "TypeScript", icon: "" },
      { name: "Vite", icon: "" },
      { name: "Zustand", icon: "" },
      { name: "Node.js", icon: "" },
      { name: "C# / .NET 8", icon: "" },
      { name: "Python", icon: "" },
      { name: "Server-Sent Events", icon: "" },
      { name: "Windows Forms", icon: "" },
    ],

    gallery: [
      {
        src: "https://github.com/user-attachments/assets/fe7f6e7e-b268-4ac8-929d-27628bb2d1f8",
        caption: "Home page and display access",
      },
      {
        src: "https://github.com/user-attachments/assets/244c8ff3-1f30-41d1-b5f2-f4761d301159",
        caption: "Desktop layout editor",
      },
      {
        src: "https://github.com/user-attachments/assets/aadca473-d309-4cd9-a2a5-d81c5660efbd",
        caption: "AC Display Unit Windows launcher",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/ac-hud",
      demo: "https://yeftakun.github.io/ac-hud",
    },
  },
};
