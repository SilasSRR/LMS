// ====== client/src/components/coursesData.js ======
const courses = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    description: "Learn HTML, CSS, JS, React...",
    shortDescription: "Learn HTML, CSS, JS, React...",
    longDescription: "Launch your career as a web developer with our intensive Web Development Bootcamp."+ 
    "This hands-on course covers everything from the basics of HTML, CSS, and JavaScript to advanced frameworks "+
    "like React, Node.js, and Express. You’ll learn how to build responsive, dynamic websites and full-stack "+
    "applications while working on real-world projects. By the end of this bootcamp, you’ll have a professional "+
    "portfolio showcasing your skills, preparing you for roles in front-end, back-end, or full-stack development. "+
    "Whether you're a beginner or looking to enhance your coding abilities, this course provides the structured "+
    "path to becoming a job-ready developer.",
    image: "/course-img/webdev.jpg",
    price: "$49.99",
    
  },
  {
    id: 2,
    title: "Data Science Masterclass",
    description:"Python, Machine Learning, AI...",
    shortDescription: "Python, Machine Learning, AI...",
    longDescription: "Dive into the world of data with our Data Science Masterclass, designed to turn you into "+
    "a proficient data scientist. This course covers essential topics like Python for data analysis, statistical "+
    "modeling, machine learning, and data visualization using tools like Pandas, NumPy, Matplotlib, and Scikit-learn. "+
    "You’ll work on real datasets, learning how to extract insights, build predictive models, and present findings "+
    "effectively. Ideal for aspiring data scientists, analysts, or professionals looking to leverage data-driven "+
    "decision-making, this masterclass provides the skills needed to thrive in the fast-growing field of data science.",
    image: "/course-img/DataScie.jpg",
    price: "$59.99"
   
  },
  {
    id: 3,
    title: "Graphic Design Basics",
    description:"Photoshop, Illustrator, Figma...",
    shortDescription: "Photoshop, Illustrator, Figma...",
    longDescription: "Unlock your creativity with Graphic Design Basics, a beginner-friendly course that teaches the "+
    "fundamentals of visual communication. You’ll explore design principles, typography, color theory, and layout "+
    "techniques using industry-standard tools like Adobe Photoshop, Illustrator, and Canva. Through hands-on projects, "+
    "you’ll create logos, posters, social media graphics, and more, building a strong foundation for a career in design. "+
    "Whether you’re an aspiring designer, marketer, or entrepreneur, this course will help you develop an eye for "+
    "aesthetics and produce professional-quality designs.",
    image: "/course-img/Graphics.jpg",
    price: "$49.99"
    
  },
  {
    id: 4,
    title: "Cybersecurity Essentials",
    description:"Network security, threats, protection...",
    shortDescription: "Network security, threats, protection...",
    longDescription: "Protect digital assets and defend against cyber threats with Cybersecurity Essentials. "+
    "This course introduces core security concepts, including network security, encryption, ethical hacking, and "+
    "risk management. You’ll learn how to identify vulnerabilities, implement security measures, and respond to "+
    "cyberattacks using tools like Kali Linux, Wireshark, and Metasploit. Perfect for IT professionals, system "+
    "administrators, or anyone interested in cybersecurity, this course provides the knowledge to secure systems "+
    "and pursue certifications like CompTIA Security+.",
    image: "/course-img/cyber.jpg",
    price: "$59.99"
   
  },
  {
    id: 5,
    title: "Cloud Computing with AWS",
    description:"AWS services, cloud architecture...",
    shortDescription: "AWS services, cloud architecture...",
    longDescription: "Master the cloud with Cloud Computing with AWS, a comprehensive guide to Amazon Web Services. "+
    "Learn how to deploy, manage, and scale applications using AWS services like EC2, S3, Lambda, and RDS. "+
    "This course covers cloud architecture, serverless computing, and DevOps integration, preparing you for AWS "+
    "certifications (e.g., AWS Certified Solutions Architect). Whether you're an IT professional or developer, "+
    "this training will equip you with in-demand cloud skills for modern tech environments.",
    image: "/course-img/cloud.jpg",
    price: "$54.99"
   
  },
  {
    id: 6,
    title: "Mobile App Development",
    description:"Android, iOS, React Native...",
    shortDescription: "Android, iOS, React Native...",
    longDescription: "Build and publish your own apps with Mobile App Development. This course covers cross-platform "+
    "development using frameworks like Flutter and React Native, as well as native development for iOS (Swift) and "+
    "Android (Kotlin). You’ll learn UI design, API integration, and app deployment, culminating in a portfolio of "+
    "functional apps. Ideal for aspiring mobile developers, this course provides the tools to create high-performance "+
    "applications for millions of users.",
    image: "/course-img/mobileapp.jpg",
    price: "$44.99"
  
  },
  {
    id: 7,
    title: "DevOps Fundamentals",
    description:"CI/CD, Docker, Kubernetes...",
    shortDescription: "CI/CD, Docker, Kubernetes...",
    longDescription: "Bridge the gap between development and operations with DevOps Fundamentals. Learn CI/CD "+
    "pipelines, containerization (Docker, Kubernetes), infrastructure as code (Terraform), and monitoring tools. "+
    "This course emphasizes automation, collaboration, and agile methodologies, preparing you for roles in DevOps "+
    "engineering. Hands-on labs will give you experience with real-world workflows, making you proficient in modern "+
    "software delivery practices.",
    image: "/course-img/devops.jpg",
    price: "$29.99"

  },
  {
    id: 8,
    title: "AI for Beginners",
    description:"Neural networks, NLP, image recognition...",
    shortDescription: "Neural networks, NLP, image recognition...",
    longDescription: "Demystify artificial intelligence with AI for Beginners, an introductory course covering "+
    "machine learning, neural networks, and AI applications. Using Python and TensorFlow, you’ll build simple AI "+
    "models, from chatbots to image classifiers. No prior experience? No problem—this course breaks down complex "+
    "concepts into easy-to-understand lessons, making AI accessible to everyone.",
    image: "/course-img/ai.jpg",
    price: "$49.99"
   
  },
  {
    id: 9,
    title: "Full Stack Development",
    description:"Frontend + Backend Integration...",
    shortDescription: "Frontend + Backend Integration...",
    longDescription: "Become a versatile developer with Full Stack Development, mastering both front-end "+
    "(HTML, CSS, JavaScript, React) and back-end (Node.js, Express, databases) technologies. Through "+
    "project-based learning, you’ll build complete web applications, learning deployment and performance "+
    "optimization. This course is your gateway to a career as a full-stack engineer.",
    image: "/course-img/fullstack.jpg",
    price: "$39.99"
   
  },
  {
    id: 10,
    title: "Python for Everybody",
    description:"Basics of Python programming...",
    shortDescription: "Basics of Python programming...",
    longDescription: "Start coding with Python for Everybody, a beginner-friendly course teaching "+
    "Python programming from scratch. Covering basics to advanced topics like web scraping and data analysis, "+
    "this course is perfect for aspiring developers, data enthusiasts, and professionals seeking automation skills.",
    image: "/course-img/Python.JPG",
    price: "$49.99"
   
  },
  {
    id: 11,
    title: "Blockchain Basics",
    description:"Decentralization, smart contracts...",
    shortDescription: "Decentralization, smart contracts...",
    longDescription: "Explore decentralized technology with Blockchain Basics, covering cryptocurrencies, "+
    "smart contracts (Solidity), and blockchain architecture. Hands-on exercises will have you building simple "+
    "DApps, ideal for developers, finance professionals, or tech enthusiasts entering the Web3 space.",
    image: "/course-img/blockchain.jpg",
    price: "$24.99"
   
  },
  {
    id: 12,
    title: "UI/UX Design Principles",
    description:"Wireframing, prototyping, user testing...",
    shortDescription: "Wireframing, prototyping, user testing...",
    longDescription: "Create intuitive digital experiences with UI/UX Design Principles. "+
    "Learn user research, wireframing (Figma, Adobe XD), prototyping, and usability testing. "+
    "This course blends theory and practice, preparing you for careers in product design or front-end development.",
    image: "/course-img/uiux.jpg",
    price: "$39.99"
   
  },
  {
    id: 13,
    title: "Game Development with Unity",
    description:"C#, Unity engine, game physics...",
    shortDescription: "C#, Unity engine, game physics...",
    longDescription: "Design and publish games with Game Development with Unity. Learn C# scripting, "+
    "3D modeling, physics, and AR/VR integration while building playable games. Perfect for indie developers "+
    "or those entering the gaming industry.",
    image: "/course-img/gamedev.jpg",
    price: "$44.99"
   
  },
  {
    id: 14,
    title: "Database Management",
    description:"SQL, NoSQL, DB design...",
    shortDescription: "SQL, NoSQL, DB design...",
    longDescription: "Master data organization with Database Management, covering SQL (MySQL, PostgreSQL) "+
    "and NoSQL (MongoDB). Learn querying, indexing, and security, essential for backend developers and data analysts.",
    image: "/course-img/db.jpg",
    price: "$39.99"
   
  },
  {
    id: 15,
    title: "Ethical Hacking",
    description:"Penetration testing, Kali Linux...",
    shortDescription: "Penetration testing, Kali Linux...",
    longDescription: "Become a cybersecurity expert with Ethical Hacking, learning penetration testing, "+
    "vulnerability assessment, and defense strategies. Earn skills aligned with CEH certification and "+
    "protect systems ethically.",
    image: "/course-img/hacking.JPG",
    price: "$49.99"
   

  },
  {
    id: 16,
    title: "Machine Learning Projects",
    description:"Hands-on ML projects...",
    shortDescription: "Hands-on ML projects...",
    longDescription: "Apply ML in real-world scenarios with Machine Learning Projects, working on datasets "+
    "to build models for fraud detection, recommendation systems, and more. Ideal for data scientists honing "+
    "practical skills.",
    image: "/course-img/ml.jpg",
    price: "$59.99"
   
  }
  // Add rest of the courses with prices...
];

export default courses;
