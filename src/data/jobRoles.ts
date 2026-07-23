import type { JobRole } from '@/types';

export const JOB_ROLES: JobRole[] = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: `We are seeking a Data Scientist to join our analytics team. You will build machine learning models, analyze large datasets, and deliver actionable insights.

Responsibilities:
- Develop and deploy machine learning models using Python, TensorFlow, and PyTorch
- Perform data analysis and statistical modeling with Pandas, NumPy, and Scikit-learn
- Create data visualizations using Matplotlib, Seaborn, and Tableau
- Build data pipelines with SQL and Spark
- Work with AWS for model deployment and scaling
- Apply NLP and deep learning techniques to unstructured data
- Communicate findings to stakeholders

Requirements:
- Strong proficiency in Python and SQL
- Experience with machine learning frameworks (TensorFlow, PyTorch, Keras)
- Knowledge of statistics and data analysis
- Experience with AWS or GCP
- Familiarity with Git and version control
- Excellent problem-solving and communication skills
- Bachelor's degree in Computer Science, Statistics, or related field`,
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    description: `We are looking for a Frontend Developer to build responsive, accessible web applications. You will work with modern JavaScript frameworks and collaborate with designers.

Responsibilities:
- Develop user interfaces using React, TypeScript, and Next.js
- Build responsive layouts with HTML, CSS, and Tailwind
- Manage application state with Redux
- Integrate REST APIs and GraphQL endpoints
- Write clean, testable code with a focus on performance
- Collaborate with designers using Figma
- Use Git and GitHub for version control

Requirements:
- 3+ years of experience with JavaScript and TypeScript
- Proficiency in React and modern frontend tooling (Webpack, Vite)
- Strong understanding of HTML, CSS, and responsive design
- Experience with REST API integration
- Familiarity with CI/CD pipelines
- Excellent teamwork and communication skills`,
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    description: `We are hiring a DevOps Engineer to automate deployments, manage infrastructure, and improve reliability across our platform.

Responsibilities:
- Manage CI/CD pipelines using Jenkins, GitHub Actions, and GitLab CI
- Infrastructure as code with Terraform and CloudFormation
- Container orchestration with Docker and Kubernetes
- Monitor systems using Prometheus and Grafana
- Manage AWS infrastructure (EC2, S3, Lambda)
- Automate configuration with Ansible
- Support microservices architecture and REST APIs

Requirements:
- Experience with Docker, Kubernetes, and Terraform
- Proficiency in Linux, Shell, and Python
- Strong AWS or Azure experience
- Experience with CI/CD tools
- Knowledge of monitoring and logging
- Bachelor's degree or equivalent experience`,
  },
  {
    id: 'fullstack-developer',
    title: 'Full Stack Developer',
    description: `We are seeking a Full Stack Developer to build end-to-end features across our web platform. You will work on both frontend and backend systems.

Responsibilities:
- Build frontend features with React, TypeScript, and Tailwind
- Develop backend services with Node.js, Express, and Python
- Design and query databases (PostgreSQL, MongoDB, Redis)
- Deploy applications on AWS with Docker
- Implement REST APIs and GraphQL
- Use Git for version control and CI/CD for deployments
- Collaborate with cross-functional teams

Requirements:
- Proficiency in JavaScript, TypeScript, and Python
- Experience with React and Node.js
- Database knowledge (SQL and NoSQL)
- Cloud experience (AWS, Docker)
- Familiarity with Git and Agile workflows
- Strong problem-solving and communication skills`,
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    description: `We are looking for a Machine Learning Engineer to productionize ML models and build scalable AI systems.

Responsibilities:
- Deploy machine learning models using TensorFlow, PyTorch, and Hugging Face
- Build data pipelines with Spark, Airflow, and Kafka
- Manage ML infrastructure on AWS and GCP
- Containerize models with Docker and Kubernetes
- Implement MLOps practices and CI/CD for ML
- Optimize model performance and latency
- Work with LLMs and generative AI

Requirements:
- Strong Python and ML framework experience
- Experience with cloud platforms (AWS, GCP)
- Knowledge of Docker, Kubernetes, and CI/CD
- Understanding of data engineering and ETL
- Experience with MLOps tools
- Excellent problem-solving skills`,
  },
  {
    id: 'backend-developer',
    title: 'Backend Developer',
    description: `We are seeking a Backend Developer to design and build scalable server-side applications and APIs.

Responsibilities:
- Design and develop REST APIs and microservices using Node.js, Express, and Python
- Build robust backend systems with Java, Spring, and Go
- Design and optimize databases (PostgreSQL, MongoDB, Redis)
- Implement authentication, authorization, and security best practices
- Use Docker and Kubernetes for containerization and orchestration
- Integrate message queues with Kafka and RabbitMQ
- Write clean, maintainable, well-tested code

Requirements:
- Strong proficiency in at least one backend language (Python, Java, Go, Node.js)
- Experience with REST API and GraphQL design
- Database design and optimization skills (SQL and NoSQL)
- Familiarity with Docker, Kubernetes, and cloud platforms (AWS, Azure)
- Understanding of microservices architecture
- Knowledge of Git and CI/CD pipelines`,
  },
  {
    id: 'mobile-developer',
    title: 'Mobile Developer',
    description: `We are looking for a Mobile Developer to build native and cross-platform mobile applications for iOS and Android.

Responsibilities:
- Develop mobile applications using Swift for iOS and Kotlin for Android
- Build cross-platform apps with React and TypeScript
- Integrate REST APIs and third-party services
- Implement responsive, accessible UI following platform design guidelines
- Optimize app performance, memory usage, and battery life
- Use Git for version control and CI/CD for automated builds
- Collaborate with designers and backend engineers

Requirements:
- 2+ years of mobile development experience (iOS or Android)
- Proficiency in Swift, Kotlin, or JavaScript with React Native
- Understanding of mobile UI/UX and platform-specific design patterns
- Experience with REST API integration and async programming
- Familiarity with Git, CI/CD, and app store deployment
- Strong problem-solving and communication skills`,
  },
  {
    id: 'cloud-architect',
    title: 'Cloud Architect',
    description: `We are hiring a Cloud Architect to design and implement scalable, secure cloud infrastructure across AWS, Azure, and GCP.

Responsibilities:
- Design cloud architecture and migration strategies for AWS, Azure, and GCP
- Implement infrastructure as code with Terraform and CloudFormation
- Define security, compliance, and governance frameworks
- Optimize cloud costs and performance
- Architect highly available, fault-tolerant systems with Docker and Kubernetes
- Establish CI/CD pipelines and DevOps best practices
- Mentor engineering teams on cloud-native patterns

Requirements:
- 5+ years of cloud architecture experience (AWS, Azure, or GCP)
- Expertise in Terraform, Kubernetes, and Docker
- Deep knowledge of networking, security, and compliance
- Experience with multi-cloud and hybrid strategies
- Strong understanding of microservices and serverless architecture
- Excellent leadership and communication skills`,
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    description: `We are seeking a Cybersecurity Analyst to protect our systems and data from threats, monitor security incidents, and respond to vulnerabilities.

Responsibilities:
- Monitor security events and respond to incidents using SIEM tools
- Perform vulnerability assessments and penetration testing
- Implement security controls and harden Linux and cloud infrastructure
- Manage firewalls, IDS/IPS, and endpoint protection
- Conduct security audits and compliance assessments
- Automate security tasks with Python and Shell scripting
- Document incidents and improve security posture

Requirements:
- Experience with SIEM, EDR, and network security tools
- Knowledge of Linux, networking, and cloud security (AWS, Azure)
- Proficiency in Python and Shell scripting
- Understanding of OWASP, NIST, and compliance frameworks
- Familiarity with Docker, Kubernetes security, and CI/CD
- Strong analytical and problem-solving skills`,
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    description: `We are looking for a Data Engineer to build and maintain scalable data pipelines, warehouses, and analytics infrastructure.

Responsibilities:
- Design and build ETL pipelines with Airflow, Spark, and Kafka
- Develop data warehousing solutions with Snowflake and Databricks
- Work with PostgreSQL, MongoDB, and Redis for data storage
- Implement data quality, governance, and lineage tracking
- Use Python and SQL for data transformation and dbt for modeling
- Deploy data infrastructure on AWS and GCP with Docker and Kubernetes
- Collaborate with analysts and scientists on data needs

Requirements:
- Strong proficiency in Python and SQL
- Experience with ETL tools (Airflow, Spark, Kafka)
- Knowledge of data warehouses (Snowflake, Databricks, Redshift)
- Familiarity with cloud platforms (AWS, GCP)
- Understanding of data modeling and dbt
- Excellent problem-solving and communication skills`,
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    description: `We are seeking a Product Manager to lead product strategy, define roadmaps, and drive cross-functional execution from concept to launch.

Responsibilities:
- Define product vision, strategy, and roadmap based on user research and data analysis
- Gather and prioritize requirements from stakeholders and customers
- Write clear product specs and user stories for engineering teams
- Analyze product metrics using SQL, Tableau, and Excel to drive decisions
- Coordinate launches with design, engineering, and marketing using Jira and Confluence
- Conduct competitive analysis and market research
- Communicate product updates to leadership and stakeholders

Requirements:
- 3+ years of product management experience
- Strong analytical skills with SQL and data visualization (Tableau, Power BI)
- Experience with Agile, Jira, and project management tools
- Excellent communication, leadership, and stakeholder management skills
- Ability to translate business needs into technical requirements
- Bachelor's degree or equivalent experience`,
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    description: `We are hiring a QA Engineer to ensure the quality and reliability of our web and mobile applications through automated and manual testing.

Responsibilities:
- Design and execute test plans, test cases, and test scripts
- Develop automated tests using Python, Selenium, and Cypress
- Perform API testing with Postman and integration testing
- Identify, document, and track bugs using Jira
- Work with CI/CD pipelines (Jenkins, GitHub Actions) to integrate automated tests
- Test web applications built with React and TypeScript
- Collaborate with developers to reproduce and resolve issues

Requirements:
- Experience with automated testing tools (Selenium, Cypress, Playwright)
- Proficiency in Python and JavaScript
- Knowledge of API testing with Postman
- Familiarity with CI/CD tools (Jenkins, GitHub Actions)
- Understanding of Agile methodologies and Jira
- Strong attention to detail and problem-solving skills`,
  },
  {
    id: 'blockchain-developer',
    title: 'Blockchain Developer',
    description: `We are looking for a Blockchain Developer to build decentralized applications and smart contracts on Ethereum and other blockchain platforms.

Responsibilities:
- Develop and audit smart contracts using Solidity and Rust
- Build decentralized applications with JavaScript, TypeScript, and React
- Integrate Web3 libraries and blockchain APIs
- Work with Ethereum, Polygon, and Layer 2 solutions
- Implement NFT and DeFi protocols
- Use Git for version control and CI/CD for contract deployment
- Optimize gas costs and ensure contract security

Requirements:
- Experience with Solidity, Rust, and smart contract development
- Proficiency in JavaScript, TypeScript, and React
- Knowledge of Ethereum, EVM, and Web3 libraries
- Understanding of DeFi, NFTs, and token standards (ERC-20, ERC-721)
- Familiarity with security auditing and testing tools
- Strong problem-solving skills`,
  },
  {
    id: 'solutions-architect',
    title: 'Solutions Architect',
    description: `We are seeking a Solutions Architect to design end-to-end technical solutions for enterprise clients, bridging business requirements with technical implementation.

Responsibilities:
- Design scalable, secure technical architectures for enterprise clients
- Map business requirements to technical solutions across AWS, Azure, and GCP
- Present architecture proposals and technical recommendations to stakeholders
- Implement proof-of-concept prototypes with Python, Java, and Node.js
- Define integration patterns using REST APIs, GraphQL, and microservices
- Ensure solutions meet security, compliance, and scalability requirements
- Guide development teams through implementation

Requirements:
- 5+ years of software architecture and design experience
- Expertise in cloud platforms (AWS, Azure, GCP) and Docker, Kubernetes
- Strong programming background (Python, Java, JavaScript)
- Experience with microservices, REST APIs, and databases (PostgreSQL, MongoDB)
- Excellent presentation, communication, and stakeholder management skills
- Bachelor's degree in Computer Science or related field`,
  },
  {
    id: 'technical-writer',
    title: 'Technical Writer',
    description: `We are looking for a Technical Writer to create clear, comprehensive documentation for our APIs, SDKs, and internal tools.

Responsibilities:
- Write and maintain API documentation, user guides, and tutorials
- Create developer documentation for REST APIs and GraphQL endpoints
- Document software architecture and internal tools using Markdown
- Collaborate with engineers to understand complex technical concepts
- Manage documentation using Git, GitHub, and Confluence
- Create diagrams, code samples, and integration guides
- Improve documentation discoverability and developer experience

Requirements:
- 2+ years of technical writing experience
- Proficiency with Markdown, Git, and documentation tools (Confluence)
- Understanding of REST APIs, GraphQL, and web technologies (HTML, CSS, JavaScript)
- Ability to read and understand code (Python, JavaScript)
- Familiarity with developer tools (GitHub, Postman, Docker)
- Excellent writing, editing, and communication skills`,
  },
  {
    id: 'site-reliability-engineer',
    title: 'Site Reliability Engineer',
    description: `We are hiring a Site Reliability Engineer to ensure the reliability, availability, and performance of our production systems.

Responsibilities:
- Design and implement monitoring and alerting with Prometheus and Grafana
- Manage incident response and post-mortems
- Automate infrastructure provisioning with Terraform and Ansible
- Build self-healing systems using Kubernetes and Docker
- Optimize application performance and latency
- Write runbooks and improve operational documentation
- Collaborate with development teams on SLOs and error budgets

Requirements:
- Experience with Prometheus, Grafana, and incident management
- Proficiency in Python, Shell scripting, and Go
- Strong knowledge of Linux, Kubernetes, and Docker
- Experience with AWS or GCP infrastructure
- Understanding of CI/CD pipelines (Jenkins, GitHub Actions)
- Excellent problem-solving and troubleshooting skills`,
  },
];

export const DEFAULT_JOB_ROLE_ID = 'data-scientist';
