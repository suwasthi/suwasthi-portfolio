export const PROFILE = {
  first: 'Suwasthiga',
  full: 'Suwasthiga Nagendramoorthy',
  email: 'Suwasthimoorthy19@gmail.com',
  github: 'https://github.com/suwasthi',
  linkedin: 'https://www.linkedin.com/in/suwasthiga-nagendramoorthy/',
  medium: 'https://medium.com/@suwasthimoorthy',
};

export const ROLES = [
  'Embedded Engineer',
  'FPGA Designer',
  'Software Engineer',
  'IoT Builder',
  'Full-Stack Developer',
];

export const PROJECTS = [
  {
    id: 'slam',
    icon: 'nav',
    t: 'Digital Twin Registration for UAV SLAM',
    d: '2026, ongoing',
    r: 'Final-year research',
    s: "Cutting a drone's position drift indoors by lining up what it sees with a 3D model of the building.",
    st: ['ROS', 'Python', 'C++', 'Open3D', 'PCL', 'RViz', 'Ubuntu'],
    b: [
      'Building a voxel-based digital twin registration framework to reduce UAV localisation drift in GPS-denied indoor environments.',
      'Exploring voxel-based alignment techniques that correct Visual-Inertial SLAM drift using existing 3D models.',
      'Benchmarking registration algorithms across datasets for localisation accuracy, runtime and alignment quality.',
    ],
    l: [],
  },
  {
    id: 'flow',
    icon: 'eye',
    t: 'FPGA Optical Flow Engine',
    d: 'Jul – Nov 2026',
    r: 'Hardware design',
    s: 'Real-time motion tracking from a live camera, computed entirely in FPGA logic.',
    st: ['FPGA', 'SystemVerilog', 'Nexys A7', 'UART', 'OV7670'],
    b: [
      'Engineered a real-time optical flow engine using the Lucas–Kanade algorithm for inter-frame motion estimation and visual drift compensation.',
      'Architected the image-processing pipeline, with Sobel filtering and Lucas–Kanade computation, in SystemVerilog.',
      'Set up OV7670 camera interfacing and UART communication, and verified real-time processing on the Xilinx Nexys A7.',
    ],
    l: [],
  },
  {
    id: 'helmet',
    icon: 'shield',
    t: 'Smart Helmet & NearAid App',
    d: 'Jul – Oct 2025',
    r: 'Solo project',
    s: 'A helmet that stops a drunk rider from starting the bike and calls for help after a crash.',
    st: ['ESP32', 'Flutter', 'GPS', 'SIM800L', 'Bluetooth', 'Google APIs'],
    b: [
      'ESP32-based alcohol, crash and helmet-wear detection with ignition control.',
      'Sends GPS emergency alerts over SIM800L and Bluetooth.',
      'NearAid, a Flutter companion app, uses Google APIs to find the nearest hospitals and their phone numbers.',
      'Covered microcontroller programming, app development, testing and debugging.',
    ],
    l: [
      ['Helmet code', 'https://github.com/suwasthi/Smart-helmet-safety-system'],
      ['NearAid app', 'https://github.com/suwasthi/NearAid'],
    ],
  },
  {
    id: 'medibox',
    icon: 'bell',
    t: 'Smart Medibox',
    d: 'Apr – Jun 2025',
    r: 'Solo project',
    s: 'Never miss a dose: medicine alarms plus live temperature, humidity and light monitoring.',
    st: ['ESP32', 'MQTT', 'Node-RED', 'IoT'],
    b: [
      'ESP32-based medicine reminder with scheduled alarms.',
      'Real-time environmental monitoring of temperature, humidity and light.',
      'MQTT communication with a Node-RED dashboard for live data and remote configuration.',
    ],
    l: [['View on GitHub', 'https://github.com/suwasthi/MediboxProject']],
  },
  {
    id: 'sportshive',
    icon: 'activity',
    t: 'SportsHive',
    d: 'Apr 2025',
    r: 'Team project',
    a: 'Most Popular Idea, SpiritX 2025',
    s: 'One place to book coaches and grounds, join clubs, apply to academies and follow competitions.',
    st: ['Web app', 'Real-time database', 'API integration'],
    b: [
      'Built a sports management platform covering coach and ground booking, club joining, academy applications and competition tracking.',
      'Worked in an agile team, reviewing and integrating code across the codebase.',
    ],
    l: [['View on GitHub', 'https://github.com/RahaviSiri/SpiritX_ImagineX']],
  },
  {
    id: 'pocket',
    icon: 'pie',
    t: 'Pocket Watch',
    d: 'Personal project',
    r: 'Solo project',
    s: 'A money tracker for expenses, budgets and spending reports.',
    st: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    b: [
      'Personal finance web app to track expenses, set budgets and generate reports.',
      'React frontend, Node.js and Express backend, MongoDB storage.',
      'JWT-based authentication for secure user sessions.',
    ],
    l: [['View on GitHub', 'https://github.com/suwasthi/pocket-watch']],
  },
  {
    id: 'nano',
    icon: 'cpu',
    t: '4-bit Nanoprocessor',
    d: 'Feb – May 2024',
    r: 'Digital design',
    s: 'A tiny CPU of my own, with a custom 12-bit instruction set, running on an FPGA.',
    st: ['VHDL', 'FPGA', 'BASYS 3', 'Vivado'],
    b: [
      'Designed a 4-bit processor with a custom 12-bit instruction set.',
      'Wrote VHDL for the instruction decoder, program ROM, ALU and control logic.',
      'Verified it in simulation and on the BASYS 3 board.',
    ],
    l: [['View on GitHub', 'https://github.com/suwasthi/Nano-Processor']],
  },
];

export const QUICK = ['ESP32', 'FPGA', 'React', 'Flutter', 'ROS'];

export const SKILLS = [
  { g: 'Languages', c: '#ff6a3d', items: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'] },
  { g: 'Hardware & HDL', c: '#f2a900', items: ['Verilog', 'SystemVerilog', 'VHDL', 'FPGA', 'RTL design', 'Vivado'] },
  { g: 'Embedded & IoT', c: '#14a38b', items: ['ESP32', 'Arduino', 'MQTT', 'Node-RED', 'UART', 'Bluetooth', 'GPS'] },
  { g: 'Web & mobile', c: '#5865f2', items: ['React', 'Node.js', 'Express', 'Flutter', 'Three.js', 'REST APIs'] },
  { g: 'Data', c: '#d63d8f', items: ['MySQL', 'MongoDB', 'Firebase'] },
  { g: 'Tools & platforms', c: '#7c5cd6', items: ['Git', 'Docker', 'Linux', 'ROS', 'Postman', 'Hyperledger Fabric', 'Hyperledger FireFly'] },
];

export const JOURNEY = [
  {
    type: 'edu', date: '2013 – 2022', title: "J/Vembadi Girls' High School", org: 'Jaffna',
    text: 'O/L 2018 with 9 A passes. A/L 2021 with 3 A passes in Combined Maths, Physics and Chemistry: island rank 125 and Jaffna district rank 9.',
  },
  {
    type: 'edu', date: 'Feb 2023', title: 'Started Computer Science & Engineering', org: 'University of Moratuwa',
    text: 'BSc Eng (Hons), later specialising in Integrated Computer Engineering.',
  },
  { type: 'lead', date: '2023 – 2024', title: 'Batch Representative', org: 'Department of CSE, Semesters 2 and 3' },
  { type: 'lead', date: '2024', title: 'Programme Committee Member', org: "Futuro 3.0 and Radiance'24" },
  {
    type: 'award', date: 'Oct 2024', title: 'First Runner-Up, HackElite 1.0', org: 'IEEE WIE Student Branch Affinity Group, UoM',
  },
  { type: 'lead', date: '2024 – 2025', title: 'HR Panel Member', org: 'Mora Lenz, University of Moratuwa' },
  { type: 'lead', date: '2024 – 2025', title: 'Education Committee Member', org: 'Mathematics Society, University of Moratuwa' },
  {
    type: 'award', date: '2025', title: 'Most Popular Idea, SpiritX', org: 'For SportsHive, among the top 10 finalist teams',
  },
  { type: 'lead', date: '2025', title: 'Company Calling Panel Member', org: '"Are You Ready 2025?" career fair, Rotaract Club of UoM' },
  { type: 'lead', date: '2025', title: 'Delegate Handling Member', org: 'Mora Media Awards' },
  {
    type: 'work', date: 'Dec 2025 – May 2026', title: 'Software Engineer Intern', org: 'Fetchseed (Pvt) Ltd', url: 'https://www.fetchseed.com',
    tags: ['Hyperledger Fabric', 'Hyperledger FireFly', 'React', 'REST APIs'],
  },
  {
    type: 'edu', date: '2026 – now', title: 'Final year', org: 'University of Moratuwa', now: true,
    text: 'Researching indoor drone localisation and building real-time vision hardware on FPGAs.',
  },
];
