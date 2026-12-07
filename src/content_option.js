const logotext = "Mahbub";
const meta = {
    title: "Md. Mahbub-Ul Haque",
    description: "Md. Mahbub-Ul Haque, Robotics Engineer at Advanced AI Lab and Co-founder & COO of Roboway Technologies, building robotics and automation systems in Bangladesh.",
};

const introdata = {
    title: "I’m Md. Mahbub-Ul Haque",
    animated: {
        first: "Robotics Engineer",
        second: "I Build Robots That Work in the Real World",
        third: "Building Bangladesh's Robotics Industry",
    },
    description: "Robotics Engineer at Advanced AI Lab and Co-founder & COO of Roboway Technologies. I design and build robotics and automation systems that leave the lab and keep working in the real world.",
    your_img_url: "",
};

const dataabout = {
    title: "About myself",
    aboutme: [
        "I’m a robotics engineer with 7+ years of experience implementing real-life robotics and automation systems: 3 years in university robotics teams and 4+ years in industry. At university, I built Mars rovers, rescue rovers, drones and CanSats for national and international competitions, including the University Rover Challenge and the European Robotics League 2022, where our team won 4th place and the Perseverance Award. I have also co-authored 5 peer-reviewed papers at the International Astronautical Congress (IAC) 2023.",
        "Since 2022, I have delivered industrial and automation systems that are still in daily use, from EV systems and hot-water fruit treatment plants to humanoid service robots, VTOL drones, and vision-based security and monitoring systems. Today I work as a Robotics Engineer at Advanced AI Lab and lead Roboway Technologies as its Co-founder & COO.",
        "My dream and life’s purpose is to help build Bangladesh’s robotics industry. Beyond work, I love exploring the unknown: technological, astronomical, geographical, philosophical and political.",
    ],
};

const worktimeline = [{
        jobtitle: "Robotics Engineer",
        where: "Advanced AI Lab, ACI AI Business, Dhaka",
        date: "2026 - Present",
    },
    {
        jobtitle: "Co-founder & COO",
        where: "Roboway Technologies, Dhaka",
        date: "2023 - Present",
    },
    {
        jobtitle: "Research Assistant",
        where: "BIOSE Research Center, BRAC University",
        date: "2025",
    },
    {
        jobtitle: "Embedded Systems Engineer",
        where: "Palki Motors Limited, Dhaka",
        date: "2022 - 2023",
    },
    {
        jobtitle: "CS Intern",
        where: "iTesseract Technologies Ltd., Dhaka",
        date: "2022",
    },
];

// Grouped skills, same as the CV
const skillgroups = [{
        label: "Robotics",
        items: "ROS and ROS 2 (Nav2), SLAM, Gazebo, sensor fusion, multi-robot coordination, inverse kinematics",
    },
    {
        label: "Software",
        items: "C, C++, Python, Java, JavaScript, SQL, MATLAB, Linux, Git/GitHub, Godot",
    },
    {
        label: "Embedded",
        items: "Raspberry Pi, Jetson, ESP32, STM32, Arduino, CAN bus, MQTT, LoRa, BLDC motor and BMS integration",
    },
    {
        label: "Mechatronics",
        items: "Fusion 360 (incl. API automation), design for manufacture, BOMs, PCB design (Eagle, EasyEDA), electrical systems and wiring harnesses, servers, networking, IP cameras",
    },
    {
        label: "AI & Vision",
        items: "OpenCV, PyTorch, face recognition, ANPR, object detection, LLM integration",
    },
    {
        label: "Research",
        items: "UGV, UAV, HRI, field-test design, simulation, academic writing",
    },
    {
        label: "Management",
        items: "Multi-domain engineering team leadership, project feasibility analysis, tenders and procurement, budgeting, business cases, facility planning, technical documentation",
    },
];

// Experience
const services = [{
        title: "Robotics Engineer, Advanced AI Lab",
        description: "Designing and building the hardware for Cloth Scanner, the lab’s AI inspection system for cut garment panels, from factory survey to fabrication-ready design, electrical system and BOMs. Also managing sourcing with the supply chain team, planning the assembly facility and the lab’s R&D robotics space, building an indoor AGV prototype, and designing a national university robotics competition. Received the lab’s Rejoicing Excellence Award (2026).",
    },
    {
        title: "Co-founder & COO, Roboway Technologies",
        description: "Leading young engineers from mechanical, electrical, embedded, software and computer-vision backgrounds, and running projects end to end, from tenders and procurement to installation and training. Delivered hot-water fruit treatment plants, a face-recognition security and AI alarm system for the Ministry of Agriculture, computer-vision KPI monitoring for Banglalink, the robotics lab at BUET’s Innovation Hub, humanoid robots for the ICT Ministry, a librarian robot and library automation for the Deputy Commissioner’s Office, Cumilla, PIXI service robots and the Tanvin 1.0 VTOL drone. Most of them are still in daily service.",
    },
    {
        title: "Research Assistant, BIOSE Research Center",
        description: "Worked on AI-assisted prosthetic limbs that give users smoother control of movement, at the Biomedical Science and Engineering (BIOSE) Research Center, BRAC University.",
    },
    {
        title: "Embedded Systems Engineer, Palki Motors",
        description: "Reverse-engineered the original Chinese EV system for Bangladesh’s first locally built EV, and built the car’s digital dashboard and IoT phone app. Led technicians in testing and debugging the motor, battery and wiring, ensured the IP rating, and prepared the car for its BRTA test and road permit.",
    },
];

// Affiliations
const others = [{
        title: "Co-founder & Electrical and Electronics Team Lead, BracU Dichari (2022)",
        description: "Led the electronics of BRAC University’s search-and-rescue rover and drone and guided junior members. 4th place and the Perseverance Award at the European Robotics League 2022 in Poland; the first Bangladeshi team to qualify.",
    },
    {
        title: "Electrical Team Lead, BracU Mongol-Tori Mars Rover (2019 - 2022)",
        description: "Built the rover’s electrical and control systems, designed PCBs and led the electrical team. 4th highest score at the University Rover Challenge 2021.",
    },
    {
        title: "Research Mentor, LaSSET, BRAC University (2022 - 2023)",
        description: "Mentored student researchers on a nanosatellite project at the Laboratory of Space System Engineering and Technology.",
    },
    {
        title: "Assistant Director, Human Resource Department, Robotics Club of BRAC University (2018 - 2022)",
        description: "Built RC robots for the club’s internal competitions and later led its human resource department.",
    },
    {
        title: "Director, Creative Department, BRAC University Adventure Club (BUAC)",
        description: "Led the club’s creative department.",
    },
    {
        title: "Co-writer, HSC ICT Textbook (Tanvir ICT Care, Dhaka)",
        description: "Co-wrote an ICT book for Higher Secondary students in Bangladesh with Md. Yasin Tanvir, application developer and lecturer at Dhaka College.",
    },
];

// Projects & Awards page
const awards = [
    "Rejoicing Excellence Award, Advanced AI Lab, 2026",
    "ICT Ministry of Bangladesh Fellowship for higher research",
    "4th place and Perseverance Award, European Robotics League 2022, Poland (BracU Dichari)",
    "4th highest score, University Rover Challenge 2021 (BracU Mongol-Tori)",
    "4th place, Kibo Robot Programming Challenge 2021, Bangladesh (BracU Scrutineer)",
    "2nd runner-up, 2nd National CanSat Competition 2020, Dhaka (ATOM RSP)",
];

const projects = [{
        title: "Real-Time Landmine Detection and Safe Path Planning Using a Swarm of UGVs",
        role: "M.Sc. research, ICT Ministry fellowship",
        description: "Ground robots working as a team, combining sensor data and terrain maps to detect landmines in real time and plan the safest path through a field.",
    },
    {
        title: "PIXI: A Humanoid Service Robot",
        role: "Chief Operating Officer, Roboway Technologies",
        description: "A low-cost humanoid robot that works as a receptionist and small service helper. It understands speech, answers questions using the ChatGPT API and takes attendance with face recognition. Two versions are in service.",
        link: "https://www.facebook.com/robowaylabs/posts/pfbid09b8NZMMjXcf5mCKXXWXe6UYgxgmjndj3ta2fvmZfMk3PpxBBSRs3DgP3u8mZMe1gl",
    },
    {
        title: "Tanvin 1.0: VTOL Surveillance Drone",
        role: "Electrical, mechanical and operations lead, Roboway Technologies",
        description: "A vertical take-off drone with a pusher motor for long-range surveillance and monitoring in defense, disaster response and public safety. In operation.",
        link: "https://www.roboway.tech/",
    },
    {
        title: "Digital Speedometer and Odometer for an EV",
        role: "Embedded systems engineer, Palki Motors",
        description: "Reads speed from the motor’s hall sensors and battery data from the BMS, shows speed, battery, indicators, trip and total distance on a screen, and sends live data to a database for the mobile app.",
        link: "https://youtu.be/22y0KJdoPW8",
    },
    {
        title: "BracU Scrutineer",
        role: "Robot programmer",
        description: "Programmed free-flying robots (Astrobee and Int-Ball) on the International Space Station for the Kibo Robot Programming Challenge 2021.",
    },
    {
        title: "ATOM RSP: CanSat",
        role: "Electrical and mechanical designer",
        description: "A model satellite the size of a soft-drink can, with its own power, sensor and communication systems.",
        link: "https://youtu.be/8uZobpCJ10U",
    },
    {
        title: "Space Kataktitis",
        role: "Team lead",
        description: "Led a team through Mission OZ 2022, a virtual human space mission: designing the spacecraft, planning the journey and building an off-world habitat.",
        link: "https://youtu.be/c4IoDodPEV0",
    },
];

const media = [{
        title: "Those who build robots to go to Mars",
        outlet: "The Daily Samakal",
        date: "13 Feb 2022",
        link: "https://epaper.samakal.com/nogor-edition/2022-02-13/8",
    },
    {
        title: "BracU Dichari: First Bangladeshi team to qualify for European Robotics League (ERL)",
        outlet: "The Business Standard",
        date: "8 May 2022",
        link: "https://www.tbsnews.net/bangladesh/education/bracu-dichari-first-bangladeshi-team-qualify-european-robotics-league-erl",
    },
    {
        title: "BracU Dichari: Brac University team makes it to European Robotics League top 5",
        outlet: "The Daily Star",
        date: "15 May 2022",
        link: "https://www.thedailystar.net/tech-startup/news/team-brac-university-makes-it-the-top-5-the-european-robotics-league-3019991",
    },
    {
        title: "Humans of BRACU Dichari (Interview)",
        outlet: "Team Bertho",
        date: "16 May 2022",
        link: "https://www.facebook.com/teambertho/posts/pfbid02jsxJX68oqNJTBvpdyzAkYKYh9sE9mHxVMB2msNGanz9gTS7MG3KmWFssQsLmbxLUl",
    },
    {
        title: "A drone made by BRAC students won the award from Poland",
        outlet: "Prothom Alo (Printed Edition)",
        date: "16 Jul 2022",
        link: "https://www.prothomalo.com/lifestyle/tyil8zjq0t",
    },
    {
        title: "BracU Dichari: A Bangladeshi robotics team on the world stage",
        outlet: "The Business Standard (Printed Edition)",
        date: "18 Aug 2022",
        link: "https://www.tbsnews.net/features/pursuit/bracu-dichari-bangladeshi-robotics-team-world-stage-479498",
    },
    {
        title: "Ekhon Joubon Jar",
        outlet: "NTV",
        date: "7 Jun 2022",
        link: "https://www.facebook.com/watch/?v=534673765029812",
    },
    {
        title: "The story behind the success was different!",
        outlet: "News24",
        date: "Nov 2022",
        link: "https://youtu.be/RMAektkV7cI",
    },
    {
        title: "How the local drone and robot will conduct rescue operations in the air and on land",
        outlet: "Prothom Alo",
        date: "26 Jul 2022",
        link: "https://www.facebook.com/watch/?v=386722286863061",
    },
    {
        title: "LEAD Talk",
        outlet: "LEAD Academy",
        date: "27 Aug 2022",
        link: "https://www.facebook.com/leadacademybd/posts/pfbid0235opg63jn9RhQWNdpFDXTDj8hWw5CZGsrFbcBvzHztmPQVoyKSVFGK2qmmjBDgX1l",
    },
    {
        title: "Campus Tech Talent",
        outlet: "TechShohor",
        date: "22 Jul 2022",
        link: "https://youtu.be/SrzND5z8CfM",
    },
];

const dataportfolio = [{
    img: "https://avatars.githubusercontent.com/u/66006757?v=4",
    description: "Visit My Portfolio",
    link: "https://sites.google.com/view/mahbub-ul-haque/home",
}, ];

const contactConfig = {
    YOUR_EMAIL: "mahbub.ul.haque.official2022@gmail.com",
    YOUR_FONE: "+8801771756444",
    description: "Contact me through email ",
    // creat an emailjs.com account
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com/MD-Mahbub-Ul-Haque",
    facebook: "https://www.facebook.com/mahbubulhaque117",
    linkedin: "https://www.linkedin.com/in/md-mahbub-ul-haque",
};

export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skillgroups,
    services,
    others,
    awards,
    projects,
    media,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
