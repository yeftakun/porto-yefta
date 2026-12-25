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
      { src: "assets/printorder/0-proj-printorder-cover.webp", caption: "PrintOrder overview" },
      { src: "assets/printorder/1-halaman-utama-pelanggan.png", caption: "Customer home and print setup" },
      { src: "assets/printorder/2-halaman-konfirmasi-toko.png", caption: "Shop confirmation" },
      { src: "assets/printorder/3-halaman-sesi-cetak.png", caption: "Print session" },
      { src: "assets/printorder/4-daftar-tugas-cetak.png", caption: "Print job list" },
      { src: "assets/printorder/5-ringkasan-portal-mitra.png", caption: "Partner portal overview" },
      { src: "assets/printorder/6-toko-portal-mitra.jpg", caption: "Partner shop settings" },
      { src: "assets/printorder/7-aplikasi-klien-desktop.png", caption: "Windows desktop client" },
      { src: "assets/printorder/8-daftar-tugas-cetak.png", caption: "Desktop print queue" },
    ],

    links: {
      github: "https://github.com/yeftakun/PrintOrder",
      demo: "https://youtu.be/zc-elQ7Lr0s",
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
        description: "Adapts the interface layout for different screen sizes.",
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
      { src: "assets/bookroom/1-bookroom-timeline-main.png", caption: "Room booking timeline and request form" },
      { src: "assets/bookroom/2-bookroom-list-booking.png", caption: "Room booking list" },
      { src: "assets/bookroom/3-bookroom-detail-booking.png", caption: "Booking details" },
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
      "Created the GitHub Actions workflow, batch conversion and sync scripts, README documentation, and template releases.",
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
      { src: "assets/laparchive/aclap1.png", caption: "Lap archive dashboard" },
      { src: "assets/laparchive/aclap2.png", caption: "Lap time leaderboard" },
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
      { name: "Lua", icon: "https://cdn.simpleicons.org/lua/2C2D72" },
      { name: "Custom Shaders Patch (CSP)", icon: "assets/icons/csp.svg" },
    ],

    gallery: [
      { src: "assets/gamepadtweaks/1-preview.png", caption: "GamepadTweaks preview in Assetto Corsa" },
      { src: "assets/gamepadtweaks/2-part1.png", caption: "Trigger signal settings" },
      { src: "assets/gamepadtweaks/3-part2.png", caption: "Trigger sensitivity curve and preview" },
      { src: "assets/gamepadtweaks/4-part3.png", caption: "Vibration manager" },
    ],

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
      "The project presents a way to keep important driving information in a clearly visible area, including on a separate screen. The layout editor lets users choose and arrange the data they need.",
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
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      {
        name: "TypeScript",
        icon: "https://cdn.simpleicons.org/typescript/3178C6",
      },
      { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
      { name: "Zustand", icon: "https://cdn.simpleicons.org/zustand/443E38" },
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      {
        name: "C# / .NET 8",
        icon: "https://cdn.simpleicons.org/dotnet/512BD4",
      },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Server-Sent Events", icon: "assets/icons/sse.svg" },
      { name: "Windows Forms", icon: "assets/icons/windows-forms.svg" },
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
      download: "https://yeftakun.github.io/ac-hud",
    },
  },

  keyptzdesktop: {
    id: "keyptz-desktop",
    title: "keyPTZ-desktop",
    subtitle:
      "A Windows utility that maps keyboard input to a virtual Xbox 360 controller for PTZ camera control in vMix.",
    category: "DESKTOP SOFTWARE",
    tags: ["Windows Application", "Input Mapping"],

    overview: [
      "keyPTZ-desktop lets operators control PTZ cameras in vMix with a keyboard by presenting keyboard input as a virtual Xbox 360 controller.",
      "The application runs in the system tray and supports using a keyboard and a physical gamepad at the same time.",
    ],

    problem: [
      "The project addresses the need to control PTZ cameras in vMix using a keyboard as a controller input source. The documentation does not describe the previous workflow or its limitations in more detail.",
    ],

    solution: [
      "The application reads configured keys and sends button, trigger, and analog axis input to a virtual Xbox 360 controller through ViGEm.",
      "Physical gamepad input is combined with virtual controller input so both can be used together.",
      "Operators can configure mappings, modifier keys, boost, Hold/Cruise, keyboard blocking, and profiles through the system tray configuration editor.",
      "The installer checks for the ViGEmBus driver and offers to install it. The documentation recommends starting keyPTZ before vMix and closing it after vMix has shut down.",
    ],

    features: [
      {
        title: "Keyboard-to-Virtual-Controller Mapping",
        description:
          "Maps keyboard keys to buttons, triggers, and analog axes on a virtual Xbox 360 controller for PTZ control shortcuts in vMix.",
      },
      {
        title: "Keyboard and Physical Gamepad",
        description:
          "Combines keyboard input on the virtual controller with buttons, triggers, and axes from a physical gamepad.",
      },
      {
        title: "Modifier and Boost",
        description:
          "Uses modifier keys to activate keyboard input and boost keys to apply a multiplier to mapped input.",
      },
      {
        title: "Hold/Cruise Controls",
        description:
          "Enables Hold/Cruise options directly from the application settings.",
      },
      {
        title: "Keyboard Key Blocking",
        description:
          "Choose whether mapped keys are always blocked, blocked only while a modifier is active, or left unblocked.",
      },
      {
        title: "Configuration Editor and Profiles",
        description:
          "Capture keys directly in the editor, change mappings and analog values, save the active configuration, and create or load profiles.",
      },
      {
        title: "System Tray Operation",
        description:
          "Open the configuration editor or exit the application from the tray menu.",
      },
    ],

    contributions: [
      "Developed the .NET Windows Forms desktop application to read keyboard input and send virtual Xbox 360 controller reports.",
      "Built physical and virtual input integration, the mapping and profile editor, and settings for modifiers, boost, Hold/Cruise, and key blocking.",
      "Prepared a Windows installer that checks for the ViGEmBus prerequisite.",
    ],

    technologies: [
      { name: "C#", icon: "https://cdn.simpleicons.org/csharp/512BD4" },
      { name: ".NET 8", icon: "https://cdn.simpleicons.org/dotnet/512BD4" },
      { name: "Windows Forms", icon: "assets/icons/windows-forms.svg" },
      { name: "ViGEm Client", icon: "assets/icons/game-controller.svg" },
      { name: "ViGEmBus", icon: "assets/icons/game-controller.svg" },
      {
        name: "Newtonsoft.Json",
        icon: "https://cdn.simpleicons.org/json/000000",
      },
    ],

    gallery: [
      { src: "assets/keyptz/1-general.png", caption: "keyPTZ-desktop general settings" },
      { src: "assets/keyptz/2-button-mapping.png", caption: "Keyboard to gamepad button mapping" },
      { src: "assets/keyptz/3-analog-gampad-mapping.png", caption: "Keyboard to gamepad analog mapping" },
      { src: "assets/keyptz/4-profiles.png", caption: "Profile option" },

    ],

    links: {
      github: "https://github.com/yeftakun/keyptz-desktop",
      demo: "",
      download: "https://yeftakun.github.io/keyptz-desktop/",
    },
  },

  miawshare: {
    id: "miawshare",
    title: "MiawShare",
    subtitle:
      "A community image-sharing platform with user accounts, post interactions, and moderation tools.",
    category: "WEB APPLICATION",
    tags: [
      "Academic Project",
      "Native PHP / No Framework",
      "Backend Development",
    ],

    overview: [
      "MiawShare is a community platform for sharing and discovering images and user-created work.",
      "This group project was developed for a Web Development course. It uses HTML, CSS, JavaScript, PHP, and MySQL without a framework, as required by the assignment.",
    ],

    problem: [
      "The project explores building a simple community web platform where users can share images, discover posts, and interact. The repository does not provide more specific user research or problem requirements.",
    ],

    solution: [
      "Users can register, verify their accounts with a one-time password sent by a Telegram bot, and upload images with a title and description.",
      "The home page displays posts. Users can search by title, description, username, or profile name, and can like or report posts.",
      "The admin panel supports user, post, and report management, as well as content detection settings. Optional image detection calls an external API service rather than a model hosted in MiawShare.",
      "Backup and restore features help archive post data and images.",
    ],

    features: [
      {
        title: "Registration and OTP Verification",
        description:
          "Users register with account details and a Telegram Chat ID, then enter the OTP sent by the bot to activate their account.",
      },
      {
        title: "Image Sharing",
        description:
          "Registered users can upload images with a title and description to publish them as community posts.",
      },
      {
        title: "Post Search",
        description:
          "Search posts by title, description, username, or profile name.",
      },
      {
        title: "Likes and Reports",
        description:
          "Users can like posts and report images they consider inappropriate.",
      },
      {
        title: "Admin Moderation",
        description:
          "Admins can manage accounts and posts, review reports, and use optional content detection connected to an external API.",
      },
      {
        title: "Backup and Restore",
        description:
          "Archive post data and images in a ZIP file, then restore them from an archive.",
      },
    ],

    contributions: [
      "The repository README identifies Yefta Asyel as a Backend contributor to this group project.",
      "The backend scope visible in the repository includes account and OTP flows, post processing, search, likes and reports, and admin functions connected to MySQL.",
    ],

    technologies: [
      { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      {
        name: "JavaScript (Vanilla)",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      { name: "PHP Native", icon: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      {
        name: "Telegram Bot API",
        icon: "https://cdn.simpleicons.org/telegram/26A5E4",
      },
    ],

    gallery: [
      { src: "assets/miawshare/1-miawshare-feed.png", caption: "MiawShare community feed" },
      { src: "assets/miawshare/2-miawshare-post.png", caption: "Community post detail" },
    ],

    links: {
      github: "https://github.com/yeftakun/miawshare",
      demo: "",
    },
  },

  picsorting: {
    id: "picsorting",
    title: "PicSorter",
    subtitle:
      "A desktop app for sorting photos and videos into multiple destination folders using keyboard shortcuts.",
    category: "DESKTOP SOFTWARE",
    tags: ["File Management", "WPF / .NET"],

    overview: [
      "PicSorter helps users review photos and videos one by one, then quickly assign destination folders using keyboard shortcuts.",
      "The app provides Copy or Move modes, session progress persistence, image previews, EXIF metadata, and a per-folder sorting summary.",
    ],

    problem: [
      "This project is aimed at speeding up the sorting of photo and video collections into different folders. The repository does not describe previous manual processes or user needs in more detail.",
    ],

    solution: [
      "Users select a source folder, add up to ten destination folders, choose Copy or Move mode, and start a sorting session. Number keys 1–0 assign destination folders, S skips a file, and Backspace undoes the last action.",
      "Sorting choices are saved as sorting_state.json so sessions can be resumed. New files are copied or moved to their destinations when the user clicks Save / Apply.",
      "Scanning supports subfolders and sorting by name, date modified, date created, or file size. Duplicate detection filters candidates by size and then compares xxHash64 hashes.",
      "Image previews display available EXIF information, such as capture time, camera model, and resolution. Videos are recognized during scanning, though video previews are not yet available.",
    ],

    features: [
      {
        title: "Shortcut-Based Sorting",
        description:
          "Use keys 1–0 to select destination folders, S to skip a file, and Backspace to undo the last action.",
      },
      {
        title: "Copy or Move Mode",
        description:
          "Choose whether source files are copied or moved after the sorting plan is applied via Save / Apply.",
      },
      {
        title: "Folder Scanning and Sorting",
        description:
          "Scan image and video files, optionally including subfolders, and sort by name, date modified, date created, or size.",
      },
      {
        title: "Resume Sorting Session",
        description:
          "Save state to sorting_state.json in the source folder and resume unfinished sessions.",
      },
      {
        title: "Previews and EXIF Metadata",
        description:
          "Display one active image along with available EXIF metadata: capture date, camera model, and resolution.",
      },
      {
        title: "Duplicate Detection",
        description:
          "Flag identical file groups in a session based on file size and xxHash64; flagging aids review without automatically skipping files.",
      },
      {
        title: "Session Statistics and Settings",
        description:
          "View the count of items assigned per folder and save favorite destination folders as well as the last-used mode for future sessions.",
      },
    ],

    contributions: [
      "The repository commit history records Yefta Asyel as a contributor to application changes and architectural migration.",
      "Separated scanning logic, file operations, session state, metadata, and duplicate detection into PicSorter.Core, with a WPF application as the interface.",
      "Added unit tests for core services such as file operations, scanning, EXIF, configuration, undo, and duplicate detection.",
    ],

    technologies: [
      { name: "C#", icon: "https://cdn.simpleicons.org/csharp/512BD4" },
      { name: ".NET 8", icon: "https://cdn.simpleicons.org/dotnet/512BD4" },
      { name: "WPF", icon: "assets/icons/windows-forms.svg" },
      { name: "WPF-UI", icon: "assets/icons/windows-forms.svg" },
      { name: "CommunityToolkit.Mvvm", icon: "" },
      { name: "MetadataExtractor", icon: "" },
      { name: "System.IO.Hashing", icon: "" },
      { name: "xUnit", icon: "https://cdn.simpleicons.org/xunit/512BD4" },
    ],

    gallery: [
      {
        src: "https://github.com/user-attachments/assets/f6c80df1-b33f-45ea-abb0-eef79317a77a",
        caption: "PicSorter usage flow diagram from the repository README.",
      },
      {
        src: "https://github.com/user-attachments/assets/0d08ca80-dff8-4b76-8c88-05ce33f81df9",
        caption:
          "App screenshot included in the repository README; the UI may come from a version prior to the WPF migration.",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/PicSorting",
      demo: "",
    },
  },

  hallconfig: {
    id: "hall-config",
    title: "HallConfig",
    subtitle:
      "A Windows utility for smoothing gamepad trigger and stick signals before forwarding them to sim racing games.",
    category: "DESKTOP SOFTWARE",
    tags: ["Gamepad Signal Processing", "WPF / .NET"],

    overview: [
      "HallConfig reads XInput-compatible controller input, processes selected axes, and forwards the result to a virtual controller for use in games.",
      "The project aims to reduce stutter or jitter in low-input ranges that can disrupt control, especially during trail braking in Assetto Corsa.",
    ],

    problem: [
      "The project documentation notes that some Hall effect controllers can produce unstable input at low trigger pressure. These fluctuations can cause brake or throttle inputs to flicker when precise control is needed.",
    ],

    solution: [
      "HallConfig applies optional smoothing and hysteresis with separate active and inactive thresholds to reduce noise and repeated state changes around input thresholds.",
      "Each supported axis—Right Trigger, Left Trigger, Left Stick X, and Left Stick Y—has its own processing configuration. Buttons, D-pad, and Right Stick are passed through directly without processing.",
      "Processed signals can be sent through ViGEm as a virtual Xbox 360 controller or through vJoy. The pipeline can be started and stopped from the app.",
      "The UI displays raw values and processed outputs in real time. Users can also save and load configurations, while the app supports system tray access.",
    ],

    features: [
      {
        title: "Per-Axis Smoothing",
        description:
          "Adjust smoothing with an alpha parameter to suppress noise. Lower alpha values produce smoother results with slower response.",
      },
      {
        title: "Hysteresis",
        description:
          "Use separate Threshold Up and Threshold Down values to prevent the signal from repeatedly toggling near a threshold.",
      },
      {
        title: "Independent Configuration",
        description:
          "Configure smoothing and hysteresis separately for Right Trigger, Left Trigger, Left Stick X, and Left Stick Y.",
      },
      {
        title: "Virtual Controller Output",
        description:
          "Send input to a virtual Xbox 360 controller via ViGEm or to a vJoy device.",
      },
      {
        title: "Real-Time Monitoring",
        description:
          "Monitor raw input values, processed output, controller connection, and pipeline rate in the app while tuning.",
      },
      {
        title: "Trigger Vibration Feedback",
        description:
          "Configure vibration feedback for Right Trigger and Left Trigger, including Proportional or Static modes, motor selection, and intensity limits.",
      },
      {
        title: "Profiles and System Tray",
        description:
          "Save or load configurations, start the app with Windows, and control the pipeline from the system tray menu.",
      },
    ],

    contributions: [
      "Developed the HallConfig Windows app and the pipeline for reading, processing, and forwarding controller input.",
      "Implemented smoothing and hysteresis processing, ViGEm/vJoy output, per-axis configuration, and real-time monitoring.",
      "Built the WPF UI, system tray controls, configuration persistence, vibration feedback, update checker, and packaging scripts.",
    ],

    technologies: [
      { name: "C#", icon: "https://cdn.simpleicons.org/csharp/512BD4" },
      { name: ".NET 8", icon: "https://cdn.simpleicons.org/dotnet/512BD4" },
      { name: "WPF", icon: "assets/icons/windows-forms.svg" },
      { name: "ViGEm", icon: "assets/icons/game-controller.svg" },
      { name: "vJoy", icon: "assets/icons/game-controller.svg" },
      { name: "XInput", icon: "assets/icons/game-controller.svg" },
      { name: "xUnit", icon: "https://cdn.simpleicons.org/xunit/512BD4" },
    ],

    gallery: [
      {
        src: "assets/proj-hall-config.png",
        caption: "HallConfig App UI",
      },
    ],

    links: {
      github: "https://github.com/yeftakun/hall-config",
      demo: "",
    },
  },

  nutriscan: {
    id: "nutriscan",
    title: "NutriScan",
    subtitle:
      "An AR app for scanning cards and learning fruit nutrition information through interactive 3D models.",
    category: "AR MOBILE APPLICATION",
    tags: ["Augmented Reality", "Academic Project"],

    overview: [
      "NutriScan is an Augmented Reality app project created for an AR/VR course assignment. It is designed for users to scan cards and view 3D fruit objects interactively.",
      "The landing page presents fruit nutrition facts and benefits as a more engaging learning experience. Android app version 1.2.1 is linked from the project site.",
    ],

    problem: [
      "The project explores how AR can make learning about fruit nutrition more interactive. The repository does not describe user research or more specific learning challenges.",
    ],

    solution: [
      "Users scan cards provided by the project to display 3D fruit models. The landing page mentions nutrition information and benefits for various fruits.",
      "The project site lists Unity and Vuforia as the technologies used for the AR app. Details about card recognition, the app UI flow, and nutrition data sources could not be verified from this repository.",
    ],

    features: [
      {
        title: "AR Card Scanning",
        description:
          "Scan the provided cards to display fruit objects as 3D models.",
      },
      {
        title: "Interactive Fruit Models",
        description:
          "Explore 3D fruit objects after scanning a card; specific interaction behaviors are not documented in the repository.",
      },
      {
        title: "Fruit Nutrition Information",
        description:
          "Learn nutrition facts and benefits for various fruits. Per-fruit nutritional details were not found in the inspected sources.",
      },
      {
        title: "Downloadable Scanner Cards",
        description:
          "The landing page provides card downloads used for scanning and exploring fruits.",
      },
    ],

    contributions: [
      "Built the NutriScan landing page outlining the concept, features, technologies, cards, and app download links.",
      "Specific contributions to AR app development, 3D models, and nutrition content were not found in this web repository.",
    ],

    technologies: [
      { name: "Unity", icon: "https://cdn.simpleicons.org/unity/FFFFFF" },
      { name: "Vuforia", icon: "" },
      { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
    ],

    gallery: [
      {
        src: "assets/nutriscan/proj-nutriscan.png",
        caption: "Home page of the NutriScan App.",
      },
      {
        src: "assets/nutriscan/proj-nutriscan-2.png",
        caption: "Scanned card displaying a 3D fruit model.",
      },
      {
        src: "assets/nutriscan/proj-nutriscan-3.png",
        caption:
          "Information of scanned fruid showing nutrition facts and benefits.",
      },
    ],

    links: {
      github: "",
      demo: "https://yeftakun.github.io/nutriscan-web/",
    },
  },
};
