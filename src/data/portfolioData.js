export const personalInfo = {
  name: "Ade Rahman",
  role: "Informatics Engineering Student & Intelligent Systems Developer",
  university: "Informatics Engineering Department",
  headline: "Building Intelligent Systems for Real-World Impact.",
  bio: "I'm Ade Rahman, an Informatics Engineering student passionate about Artificial Intelligence, Machine Learning, Computer Vision, Embedded Systems, IoT, Renewable Energy Research, and Software Engineering. I build intelligent software and hardware solutions that solve real-world problems through innovation, research, and continuous learning.",
  location: "Indonesia",
  email: "adeerahman848@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  portfolioUrl: "https://ade-rahman.dev",
  avatarUrl: "/ade_real_portrait.jpg",
  aiAvatarUrl: "/ade_portrait.png",
  resumeUrl: "#resume",
};

export const stats = [
  {
    label: "Engineering Disciplines",
    value: "7+",
    sub: "AI, IoT, CV, Energy, Web, ML, Embedded",
  },
  {
    label: "Projects Completed",
    value: "15+",
    sub: "Software & Hardware prototypes",
  },
  {
    label: "Research Focus",
    value: "Renewable Energy",
    sub: "Solar PV & Archimedes Screw LSTM",
  },
  {
    label: "Industry Experience",
    value: "3 Roles",
    sub: "IT Intern, Tech Founder, Operator",
  },
];

export const techStackCategories = [
  {
    id: "ai-ml",
    name: "Artificial Intelligence & ML",
    description:
      "Deep learning models, computer vision algorithms, and intelligent automated agents.",
    skills: [
      {
        name: "TensorFlow",
        level: "Advanced",
        icon: "Brain",
        desc: "Building neural networks & LSTM time-series predictors",
      },
      {
        name: "OpenCV",
        level: "Advanced",
        icon: "Eye",
        desc: "Real-time image processing, thresholding, and biometric tracking",
      },
      {
        name: "YOLO",
        level: "Proficient",
        icon: "Target",
        desc: "Real-time multi-class object detection and bounding box inference",
      },
      {
        name: "MediaPipe",
        level: "Advanced",
        icon: "Hand",
        desc: "21-landmark hand gesture tracking & facial mesh keypoints",
      },
      {
        name: "Face Recognition",
        level: "Advanced",
        icon: "UserCheck",
        desc: "Deep metric embedding face identification & anti-spoofing",
      },
      {
        name: "LSTM Neural Networks",
        level: "Advanced",
        icon: "TrendingUp",
        desc: "Recurrent models for renewable energy & sensor forecasting",
      },
    ],
  },
  {
    id: "software-eng",
    name: "Software Engineering",
    description:
      "Robust Web APIs, backend microservices, and modern frontend application development.",
    skills: [
      {
        name: "PHP",
        level: "Expert",
        icon: "Code",
        desc: "Server-side web scripting and legacy application maintenance",
      },
      {
        name: "Laravel",
        level: "Advanced",
        icon: "Layers",
        desc: "Enterprise REST APIs, MVC architecture, Eloquent ORM, Auth",
      },
      {
        name: "JavaScript (ES6+)",
        level: "Advanced",
        icon: "FileCode",
        desc: "Async event loop, modern DOM, SPA architecture, React",
      },
      {
        name: "MySQL",
        level: "Advanced",
        icon: "Database",
        desc: "Relational schema design, query optimization, indexed views",
      },
      {
        name: "REST API Design",
        level: "Advanced",
        icon: "Server",
        desc: "JSON web tokens, rate limiting, OpenAPI specifications",
      },
    ],
  },
  {
    id: "embedded-iot",
    name: "Embedded Systems & IoT",
    description:
      "Hardware microcontrollers, industrial communication protocols, and sensor instrumentation.",
    skills: [
      {
        name: "ESP32",
        level: "Expert",
        icon: "Cpu",
        desc: "Dual-core 32-bit Wi-Fi/Bluetooth SoC programming in C++",
      },
      {
        name: "Arduino",
        level: "Advanced",
        icon: "Radio",
        desc: "Firmware development, SPI/I2C sensor integration, interrupt handlers",
      },
      {
        name: "MQTT Protocol",
        level: "Advanced",
        icon: "Wifi",
        desc: "Lightweight publish-subscribe telemetry streaming via Mosquitto",
      },
      {
        name: "Modbus RTU / RS485",
        level: "Advanced",
        icon: "Activity",
        desc: "Industrial energy meter data acquisition and master-slave polling",
      },
      {
        name: "Sensor Integration",
        level: "Expert",
        icon: "Zap",
        desc: "PZEM-004T AC power meters, ACS712 current sensors, DHT22, Hall effect",
      },
    ],
  },
  {
    id: "renewable-energy",
    name: "Renewable Energy Research",
    description:
      "Hybrid microgrid modeling, Archimedes screw hydro dynamics, and solar power forecasting.",
    skills: [
      {
        name: "Solar PV Systems",
        level: "Advanced",
        icon: "Sun",
        desc: "MPPT solar array tracking, inverter efficiency & tilt optimization",
      },
      {
        name: "Archimedes Screw Turbine",
        level: "Research",
        icon: "Wind",
        desc: "Low-head hydro screw energy generation, hydrodynamic torque modeling",
      },
      {
        name: "Hybrid Energy Systems",
        level: "Advanced",
        icon: "BatteryCharging",
        desc: "Combined Solar-Hydro microgrids with battery storage management",
      },
      {
        name: "Energy Prediction (LSTM)",
        level: "Advanced",
        icon: "BarChart3",
        desc: "Multi-variable LSTM forecasting combining weather & hydro flow",
      },
    ],
  },
  {
    id: "engineering-tools",
    name: "Engineering Tools & Platforms",
    description:
      "Workflow tools, cloud platforms, version control, and low-code digitizing tools.",
    skills: [
      {
        name: "Git & GitHub",
        level: "Advanced",
        icon: "GitBranch",
        desc: "Branching strategies, pull requests, release tagging, CI/CD",
      },
      {
        name: "VS Code",
        level: "Advanced",
        icon: "Terminal",
        desc: "Custom development environment, PlatformIO for ESP32, debugging",
      },
      {
        name: "Figma",
        level: "Proficient",
        icon: "Figma",
        desc: "UI/UX wireframing, component design systems, modern prototypes",
      },
      {
        name: "Google AppSheet",
        level: "Expert",
        icon: "Grid",
        desc: "No-code rapid app development for inventory digitization & stock audits",
      },
    ],
  },
];

export const projects = [
  {
    id: "renewable-energy-prediction",
    title: "Renewable Energy Prediction System",
    subtitle: "Hybrid Solar PV & Archimedes Screw Turbine LSTM Forecast",
    category: "Renewable Energy",
    tags: [
      "LSTM",
      "TensorFlow",
      "Solar PV",
      "Archimedes Screw",
      "Python",
      "Flask",
      "IoT",
    ],
    image: "/project_renewable_lstm.png",
    shortDescription:
      "Deep learning prediction system utilizing multi-variable LSTM neural networks to forecast power output for hybrid Solar PV and low-head Archimedes Screw Hydro Turbines.",
    featured: true,
    github: "https://github.com/aderahman/renewable-energy-prediction-lstm",
    liveDemo: "#sandbox-energy",
    metrics: [
      { label: "Forecast Accuracy", value: "94.8%" },
      { label: "Mean Absolute Error", value: "1.24 kW" },
      { label: "Prediction Horizon", value: "48 Hours" },
    ],
    caseStudy: {
      overview:
        "Renewable energy sources like Solar PV and Archimedes Screw Turbines exhibit fluctuating generation patterns due to weather and hydro-flow variations. This project engineered a multi-variable LSTM model trained on environmental sensor streams to accurately predict energy yield, enabling efficient grid integration and battery dispatching.",
      problem:
        "Traditional static models fail to account for non-linear hydrodynamic flow changes in Archimedes Screw Turbines combined with rapid cloud coverage shifts impacting solar arrays. Unpredictable output leads to energy imbalance and suboptimal battery storage management.",
      solution:
        "Developed an end-to-end forecasting pipeline that ingests real-time stream telemetry (water flow rate, water level, solar irradiance, ambient temperature) into a 2-layer LSTM model. The system predicts 48-hour forward power curves with high fidelity.",
      architecture: [
        "Sensor Node Layer: ESP32 + Modbus RS485 Energy Meters & Hydro Sensors",
        "MQTT Telemetry Broker: Real-time telemetry ingestion via Mosquitto",
        "Data Preprocessing & Scaling: Sliding window normalizer in Python",
        "LSTM Deep Learning Engine: PyTorch / TensorFlow 2-layer Recurrent Network",
        "Interactive Dashboard: Real-time web visualization with forecast overlays",
      ],
      lessonsLearned:
        "Sliding window length selection significantly impacts sequence memory. A 24-hour historical window combined with temperature-weighted features yielded the lowest RMSE without overfitting.",
      results:
        "Achieved 94.8% prediction accuracy for a 48-hour forecast horizon and reduced battery discharge stress cycles by 32% in simulation tests.",
      timeline:
        "3 Months (Research, Hardware Prototyping, Model Training, Web Portal)",
    },
  },
  {
    id: "face-recognition-attendance",
    title: "Face Recognition Attendance System",
    subtitle:
      "High-accuracy Biometric Check-in with Anti-Spoofing & Instant Logging",
    category: "AI & Computer Vision",
    tags: [
      "Computer Vision",
      "OpenCV",
      "Python",
      "Face Recognition",
      "SQLite",
      "Flask",
    ],
    image: "/project_face_attendance.png",
    shortDescription:
      "Automated biometric attendance verification system featuring deep metric embedding face identification, liveness detection, and instant database check-in.",
    featured: true,
    github: "https://github.com/aderahman/face-recognition-attendance-system",
    liveDemo: "#sandbox-cv",
    metrics: [
      { label: "Recognition Speed", value: "< 0.3s" },
      { label: "Facial Embedding Match", value: "99.4%" },
      { label: "Liveness Verification", value: "Enabled" },
    ],
    caseStudy: {
      overview:
        "Designed for educational institutions and corporate workplaces to eliminate manual roll calls and proxy attendance. Uses facial landmark localization and 128-dimensional deep metric embeddings to recognize registered faces in under 300 milliseconds.",
      problem:
        "Manual attendance taking is time-consuming, prone to human error, and susceptible to buddy punching. Existing RFID systems require physical cards that are easily shared.",
      solution:
        "Engineered a camera-based attendance station that captures live video frames, detects facial bounding boxes using HOG/CNN, computes 128D facial feature vectors, and compares euclidean distance against stored employee/student embeddings with anti-photo spoofing checks.",
      architecture: [
        "Camera Capture Feed: 60 FPS OpenCV Video Stream",
        "Face Detection & Alignment: Dlib 68-point facial landmark landmarking",
        "Deep Embedding Extraction: ResNet-based face encoder generating 128D vectors",
        "Metric Classification & Anti-Spoofing: Liveness texture analyzer + Euclidean matcher",
        "Database & Logging Engine: Automatic timestamped check-in record logging",
      ],
      lessonsLearned:
        "Lighting variations severely degrade raw pixel comparisons. Normalizing image contrast with CLAHE (Contrast Limited Adaptive Histogram Equalization) drastically improved low-light recognition.",
      results:
        "Processed 100+ daily check-ins with 0 false acceptances and reduced total roll call time from 15 minutes to under 2 minutes per session.",
      timeline:
        "2 Months (Algorithm Tuning, GUI Interface, Database Optimization)",
    },
  },
  {
    id: "iot-energy-dashboard",
    title: "IoT Energy Monitoring Dashboard",
    subtitle: "Real-time Telemetry & Microcontroller Hardware Integration",
    category: "IoT & Embedded",
    tags: [
      "ESP32",
      "MQTT",
      "Modbus RTU",
      "C++",
      "Node.js",
      "React",
      "Chart.js",
    ],
    image: "/project_iot_energy.png",
    shortDescription:
      "Industrial-grade IoT monitoring platform connecting ESP32 microcontrollers and Modbus RTU energy meters for live AC power quality telemetry.",
    featured: true,
    github: "https://github.com/aderahman/iot-energy-monitoring-dashboard",
    liveDemo: "#sandbox-energy",
    metrics: [
      { label: "Sampling Rate", value: "1000 ms" },
      { label: "Protocol", value: "Modbus + MQTT" },
      { label: "Power Accuracy", value: "99.1%" },
    ],
    caseStudy: {
      overview:
        "An end-to-end hardware-software solution engineered to monitor voltage, current, active power, reactive power, and power factor across electrical loads in real time.",
      problem:
        "Industrial machinery and renewable microgrids lack real-time visibility into power surges, phase imbalances, and excessive standby power loss, leading to equipment overheating.",
      solution:
        "Interfaced ESP32 microcontrollers with PZEM-004T power meters over RS485 Modbus RTU, transmitting packetized JSON telemetry over MQTT to a web dashboard with threshold alert triggers.",
      architecture: [
        "Microcontroller Layer: ESP32 running custom C++ firmware with FreeRTOS tasks",
        "Industrial Bus: RS485 Modbus RTU master polling AC power meters",
        "Network Layer: MQTT Publisher transmitting over TLS encrypted WebSockets",
        "Backend Broker: Node.js server consuming telemetry & persisting metrics",
        "Web Dashboard: Interactive telemetry graphs with live gauge indicators",
      ],
      lessonsLearned:
        "Single-threaded Arduino code caused packet drops during Wi-Fi reconnects. Switching to FreeRTOS dual-core tasks isolated sensor polling to Core 0 and MQTT network sync to Core 1.",
      results:
        "Successfully tracked 24/7 continuous energy consumption with 99.1% hardware measurement accuracy and instant SMS/Email alerts for voltage spikes.",
      timeline:
        "2.5 Months (Schematic Design, PCB Assembly, Firmware, Web App)",
    },
  },
  {
    id: "gesture-mouse-controller",
    title: "Hand Gesture Mouse Controller",
    subtitle: "AI Computer Vision Touchless Human-Computer Interaction",
    category: "AI & Computer Vision",
    tags: [
      "MediaPipe",
      "OpenCV",
      "Python",
      "PyAutoGUI",
      "Computer Vision",
      "HCI",
    ],
    image: "/project_gesture_mouse.png",
    shortDescription:
      "Touchless computer mouse controller utilizing MediaPipe 21 hand-landmark tracking and OpenCV to control cursor position, clicks, and scrolling via natural hand gestures.",
    featured: true,
    github: "https://github.com/aderahman/hand-gesture-mouse-controller",
    liveDemo: "#sandbox-cv",
    metrics: [
      { label: "Tracked Landmarks", value: "21 Points" },
      { label: "Latency", value: "12 ms" },
      { label: "Supported Gestures", value: "Cursor, Click, Drag, Scroll" },
    ],
    caseStudy: {
      overview:
        "Built an accessibility-focused human-computer interface enabling users to operate a PC desktop using intuitive hand gestures recorded through a standard webcam without specialized hardware.",
      problem:
        "Users with physical disabilities or professionals operating in sterile medical/cleanroom environments cannot touch standard physical mice and keyboards.",
      solution:
        "Engineered a low-latency Python vision pipeline that extracts 21 3D hand coordinates from a camera feed, applies Exponential Moving Average smoothing to cursor coordinates, and maps pinch gestures to mouse click events.",
      architecture: [
        "Webcam Stream Input: Real-time 720p 60fps video capture",
        "Hand Landmark Detection: MediaPipe Hands neural network pipeline",
        "Spatial Coordinate Transformation: Mapping camera frame bounds to screen resolution",
        "Jitter Reduction Filter: Adaptive Kalman / EMA smoothing filter for steady cursor movement",
        "Gesture State Machine: Pinch, Index-pointing, Fist-drag, and Palm-scroll trigger system",
      ],
      lessonsLearned:
        "Hand jitter at high screen resolutions caused cursor shaking. Implementing a dynamic deadzone combined with logarithmic velocity scaling provided ultra-smooth pixel-accurate targeting.",
      results:
        "Achieved smooth 60 FPS operation with 12ms processing latency, enabling effortless web navigation and desktop control without physical contact.",
      timeline:
        "1.5 Months (Algorithm R&D, Smoothing Optimization, Usability Testing)",
    },
  },
  {
    id: "inventory-stock-opname",
    title: "Inventory Stock Opname System",
    subtitle:
      "Digital Inventory Recording & Audit Automation with Google AppSheet",
    category: "Software Engineering",
    tags: [
      "Google AppSheet",
      "Google Workspace API",
      "Barcode Scanning",
      "Database Digitization",
    ],
    image: "/project_face_attendance.png",
    shortDescription:
      "Enterprise mobile inventory audit application built for PT Arion Tech Indonesia, replacing manual paper stock opname with barcode scanning and automated cloud synchronization.",
    featured: true,
    github: "https://github.com/aderahman/inventory-stock-opname-appsheet",
    liveDemo: "#experience",
    metrics: [
      { label: "Audit Time Savings", value: "70%" },
      { label: "Discrepancy Error Rate", value: "< 0.1%" },
      { label: "Items Digitized", value: "5,000+" },
    ],
    caseStudy: {
      overview:
        "Developed during IT Internship at PT Arion Tech Indonesia. Digitized manual paper-based stock taking processes into a mobile application with instant camera barcode scanning, offline caching, and automated audit report generation.",
      problem:
        "Manual stock opname relied on physical clipboard tally sheets, resulting in slow data entry, human transcription errors, lost records, and delayed management reporting.",
      solution:
        "Architected a custom Google AppSheet solution with automated workflow triggers, dynamic schema validation, camera barcode reader integration, and automatic reconciliation against warehouse ERP master data.",
      architecture: [
        "Mobile App Layer: AppSheet hybrid mobile interface with camera barcode reader",
        "Data Schema & Relational Tables: Google Sheets / Cloud SQL relational data model",
        "Validation Rules: Auto-calculation of stock variance and historical audit logs",
        "Cloud Automation: Google Apps Script webhooks for automated PDF audit report emailing",
      ],
      lessonsLearned:
        "Warehouse environments frequently lack reliable cellular connectivity. Configuring full offline app storage enabled warehouse operators to record hundreds of items seamlessly without dropped data.",
      results:
        "Reduced stock opname completion time by 70%, eliminated paper cost, and provided executive management with real-time stock discrepancy reports.",
      timeline: "2 Months (Internship project at PT Arion Tech Indonesia)",
    },
  },
  {
    id: "ai-voice-assistant",
    title: "AI Voice Assistant System",
    subtitle: "Natural Language Desktop Command & Automation Agent",
    category: "AI & Computer Vision",
    tags: [
      "Speech Recognition",
      "Python",
      "NLP",
      "PyTTSx3",
      "API Integration",
      "Automation",
    ],
    image: "/project_gesture_mouse.png",
    shortDescription:
      "Intelligent desktop voice assistant that performs system commands, answers questions, controls media, and automates daily developer workflows through natural spoken language.",
    featured: false,
    github: "https://github.com/aderahman/ai-voice-assistant-python",
    liveDemo: "#projects",
    metrics: [
      { label: "Voice Wake Word", value: "Active" },
      { label: "Response Speed", value: "< 0.8s" },
      { label: "Custom Commands", value: "30+" },
    ],
    caseStudy: {
      overview:
        "An automated voice assistant capable of converting spoken audio into actionable system tasks, web searches, application execution, and smart home IoT device control.",
      problem:
        "Developers and multitaskers spend excessive time context-switching between windows for minor tasks like launching apps, querying specs, or starting timers.",
      solution:
        "Built a Python agent integrating speech-to-text engines, intent classification, local command dispatchers, and offline text-to-speech output.",
      architecture: [
        "Audio Listener: Continuous background microphone monitoring with noise suppression",
        "STT Engine: Google Speech Recognition & Whisper acoustic parsing",
        "Intent Router: Regular expression and keyword classifier for system commands",
        "Execution Handler: OS subprocess control, web API queries, and TTS audio feedback",
      ],
      lessonsLearned:
        "Ambient background noise caused false wake-word activations. Incorporating energy threshold calibration prior to speech processing eliminated random triggers.",
      results:
        "Streamlined daily workstation automation with 30+ custom spoken commands executed in under 0.8 seconds.",
      timeline: "1 Month",
    },
  },
  {
    id: "machine-learning-prediction-models",
    title: "Machine Learning Multi-Domain Models",
    subtitle:
      "Supervised & Unsupervised Models for Analytics and Classification",
    category: "AI & Computer Vision",
    tags: [
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Random Forest",
      "XGBoost",
    ],
    image: "/project_ml_prediction.png",
    shortDescription:
      "Suite of predictive machine learning models for statistical data analysis, regression forecasting, customer segmentation, and feature importance analysis.",
    featured: false,
    github: "https://github.com/aderahman/machine-learning-prediction-models",
    liveDemo: "#projects",
    metrics: [
      { label: "Models Benchmark", value: "8 Algorithms" },
      { label: "F1 Score", value: "0.93" },
      { label: "Dataset Scale", value: "100k Rows" },
    ],
    caseStudy: {
      overview:
        "A comprehensive machine learning repository showcasing end-to-end data pipelines from exploratory data analysis (EDA) to feature engineering, cross-validation, hyperparameter tuning, and deployment.",
      problem:
        "Raw tabular datasets contain missing values, skewed distributions, and multi-collinear features that degrade naive model performance.",
      solution:
        "Developed reusable Python pipelines utilizing Scikit-learn Pipelines, StandardScalers, OneHotEncoders, Random Forests, Gradient Boosting (XGBoost), and K-Means Clustering.",
      architecture: [
        "EDA & Preprocessing: Pandas profiling, missing value imputation, outlier clipping",
        "Feature Engineering: Polynomial feature expansion, principal component analysis (PCA)",
        "Model Selection: GridSearch CV tuning hyperparameters across 5-fold splits",
        "Evaluation & Visuals: ROC-AUC curves, confusion matrices, SHAP feature importance",
      ],
      lessonsLearned:
        "Feature scaling is critical when comparing distance-based models (KNN, SVM) against tree-based ensembles.",
      results:
        "Delivered standardized ML pipelines achieving an average F1-score of 0.93 across benchmark datasets.",
      timeline: "Ongoing Research Repository",
    },
  },
  {
    id: "fullstack-web-application",
    title: "Full Stack Laravel & React Application",
    subtitle: "Modern Web Platform with REST API Architecture & MySQL Database",
    category: "Software Engineering",
    tags: [
      "Laravel",
      "PHP",
      "React",
      "JavaScript",
      "MySQL",
      "Tailwind CSS",
      "REST API",
    ],
    image: "/project_renewable_lstm.png",
    shortDescription:
      "High-performance full stack web application featuring Laravel backend API, JWT authentication, responsive React UI, and optimized MySQL database queries.",
    featured: false,
    github: "https://github.com/aderahman/fullstack-laravel-react-app",
    liveDemo: "#projects",
    metrics: [
      { label: "API Latency", value: "< 45 ms" },
      { label: "Security", value: "JWT + CSRF Protected" },
      { label: "Lighthouse Score", value: "98/100" },
    ],
    caseStudy: {
      overview:
        "A modern web application built following domain-driven architecture, separating the backend REST API (Laravel) from the single-page application frontend (React + Tailwind CSS).",
      problem:
        "Legacy monolithic web apps struggle with slow page reloads, rigid UI components, and difficulty serving cross-platform mobile APIs.",
      solution:
        "Architected a decoupled application stack using Laravel Sanctum/JWT for stateless authentication, Eloquent eager loading to eliminate N+1 queries, and React components for smooth UI states.",
      architecture: [
        "Backend Framework: Laravel REST API with controller-repository pattern",
        "Database Layer: MySQL with indexed foreign keys and database migrations",
        "Frontend Application: React SPA with state management and Tailwind CSS styling",
        "Deployment Pipeline: Nginx web server reverse proxy and HTTPS SSL configuration",
      ],
      lessonsLearned:
        "Decoupling frontend and backend cleanly allows independent scaling and simplifies building mobile native APIs in future iterations.",
      results:
        "Achieved sub-50ms API response times and a 98/100 Google Lighthouse performance score.",
      timeline: "2 Months",
    },
  },
];

export const renewableResearch = {
  title: "Renewable Energy Research",
  subtitle:
    "Pioneering Hybrid Microgrid Intelligence & Low-Head Hydro Generation",
  description:
    "My academic research focuses on integrating machine learning with clean energy systems, specifically modeling Solar PV arrays and low-head Archimedes Screw Hydro Turbines for rural energy resilience.",
  topics: [
    {
      id: "solar-pv",
      name: "Solar PV Optimization",
      icon: "Sun",
      desc: "Maximum Power Point Tracking (MPPT) data modeling and temperature-dependent efficiency prediction.",
    },
    {
      id: "archimedes-screw",
      name: "Archimedes Screw Hydro Turbine",
      icon: "Wind",
      desc: "Hydrodynamic torque analysis, screw inclination angle optimization (22°-35°), and low-head river flow energy extraction.",
    },
    {
      id: "hybrid-energy",
      name: "Hybrid Renewable Microgrid",
      icon: "Zap",
      desc: "Combining solar generation with continuous 24/7 hydro screw output to create stable baseload power for off-grid communities.",
    },
    {
      id: "ml-energy-prediction",
      name: "ML Energy Prediction (LSTM)",
      icon: "Cpu",
      desc: "Multi-step time-series forecasting utilizing Deep LSTM networks to predict grid power demand and generation 48 hours in advance.",
    },
  ],
  stats: [
    {
      value: "30-35°",
      label: "Optimal Screw Angle",
      sub: "Max Hydro Efficiency",
    },
    {
      value: "85%+",
      label: "Hydro Turbine Efficiency",
      sub: "Low-head hydraulic head < 3m",
    },
    {
      value: "48 Hrs",
      label: "LSTM Forecast Window",
      sub: "Multi-variable time-series",
    },
    {
      value: "24/7",
      label: "Baseload Availability",
      sub: "Hybrid Solar + Hydro flow",
    },
  ],
};

export const experiences = [
  {
    role: "Information Technology Intern",
    company: "PT Arion Tech Indonesia",
    period: "Internship Period",
    type: "Industry Internship",
    location: "Indonesia",
    description:
      "Spearheaded digital transformation by developing an Inventory Stock Opname System using Google AppSheet. Digitized physical warehouse stock auditing, automated barcode scanning, and improved operational auditing speed by 70%.",
    highlights: [
      "Designed relational database schemas and automated workflow formulas in Google AppSheet.",
      "Integrated smartphone camera barcode scanning for rapid stock identification.",
      "Built automated Apps Script triggers for PDF stock discrepancy report generation.",
      "Trained warehouse personnel on mobile app usage, reducing paper waste to zero.",
    ],
    tech: [
      "Google AppSheet",
      "Google Apps Script",
      "Barcode API",
      "Process Digitization",
    ],
  },
  {
    role: "Tech Entrepreneur & Digital Marketer",
    company: "Self-Employed / Online Business",
    period: "Entrepreneurship Journey",
    type: "Business Founder",
    location: "Indonesia",
    description:
      "Founded and operated an independent online retail business. Executed end-to-end digital marketing strategies, created promotional video content, performed live selling broadcasts on TikTok, and managed brand strategy.",
    highlights: [
      "Built brand identity, promotional graphics, and video advertisements.",
      "Conducted interactive TikTok Live streaming sessions to drive audience engagement & direct sales.",
      "Managed supply chain, inventory procurement, customer service, and order fulfillment.",
      "Utilized digital analytics to optimize advertisement conversion rates and return on ad spend (ROAS).",
    ],
    tech: [
      "TikTok Marketing",
      "Content Creation",
      "Video Editing",
      "UI Design",
      "Digital Strategy",
    ],
  },
  {
    role: "Production Operator",
    company: "Manufacturing Industry",
    period: "Operational Experience",
    type: "Full-Time Operation",
    location: "Indonesia",
    description:
      "Operated industrial manufacturing equipment following strict Standard Operating Procedures (SOP), quality assurance guidelines, and industrial safety compliance.",
    highlights: [
      "Maintained machine operational stability and enforced product specification checks.",
      "Collaborated with cross-functional maintenance teams to report line efficiency and hardware anomalies.",
      "Fostered strong operational discipline, teamwork, and problem-solving under tight deadlines.",
    ],
    tech: [
      "Industrial SOP",
      "Quality Assurance",
      "Equipment Operation",
      "Operational Safety",
    ],
  },
];

export const certificates = [
  {
    title: "Artificial Intelligence & Machine Learning Specialization",
    issuer: "Leading Technology Learning Institute",
    date: "2025",
    credentialId: "CERT-AI-ML-8842",
    verifyUrl: "https://example.com/verify/CERT-AI-ML-8842",
    image: "/project_ml_prediction.png",
    skills: [
      "Neural Networks",
      "TensorFlow",
      "Deep Learning",
      "Model Evaluation",
    ],
  },
  {
    title: "Computer Vision & Image Processing Masterclass",
    issuer: "OpenCV & Tech Education",
    date: "2024",
    credentialId: "CERT-CV-9931",
    verifyUrl: "https://example.com/verify/CERT-CV-9931",
    image: "/project_face_attendance.png",
    skills: ["OpenCV", "MediaPipe", "Biometrics", "Object Detection"],
  },
  {
    title: "Embedded Systems & IoT Engineering Certification",
    issuer: "Microcontroller Systems Academy",
    date: "2024",
    credentialId: "CERT-IOT-7714",
    verifyUrl: "https://example.com/verify/CERT-IOT-7714",
    image: "/project_iot_energy.png",
    skills: ["ESP32", "MQTT", "Modbus RTU", "C++ Firmware"],
  },
  {
    title: "Full Stack Software Engineering & Laravel",
    issuer: "Web Development Board",
    date: "2024",
    credentialId: "CERT-FS-4412",
    verifyUrl: "https://example.com/verify/CERT-FS-4412",
    image: "/project_renewable_lstm.png",
    skills: ["Laravel", "PHP", "REST APIs", "MySQL Database"],
  },
];
