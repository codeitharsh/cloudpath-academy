export const NAV_LINKS = [
  { label: 'Why Us',     href: '#why-us' },
  { label: 'Roadmap',    href: '#roadmap' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Pricing',    href: '#pricing' },
  { label: 'FAQ',        href: '#faq' },
];

export const HERO = {
  badge: "India's #1 AWS Cloud Training Program",
  title: ['Become an ', 'AWS Certified', ' Cloud Engineer'],
  subtitle: 'Structured live online training with real-world projects, AWS certifications, resume building, 1-on-1 mentorship, and full job support. Go from beginner to cloud professional in 16 weeks.',
  stats: [
    { num: '2,800+',  label: 'Students Trained' },
    { num: '94%',     label: 'Placement Rate' },
    { num: '₹12 LPA', label: 'Avg. Package' },
    { num: '4.9 ★',   label: 'Student Rating' },
  ],
};

export const TRUST_ITEMS = [
  { icon: '✅', text: 'AWS Authorized Training Partner' },
  { icon: '🏆', text: 'ISO 9001:2015 Certified Program' },
  { icon: '👨‍💼', text: 'Industry Expert Instructors' },
  { icon: '💼', text: '150+ Hiring Partners' },
  { icon: '🎓', text: 'Globally Recognized Certificates' },
];

export const WHY_US = [
  { icon: '📡', title: 'Live Interactive Classes',      desc: 'Real-time sessions with Q&A, code-alongs, and direct instructor access. No pre-recorded filler.' },
  { icon: '🗺️', title: 'Structured Learning Roadmap', desc: 'Curated path from absolute beginner to AWS-certified professional in 16 structured weeks.' },
  { icon: '🛠️', title: 'Real Industry Projects',       desc: 'Build 10+ production-grade cloud projects that land directly on your portfolio and resume.' },
  { icon: '🏅', title: 'AWS Certification Prep',       desc: 'Dedicated exam prep with practice tests, mock exams, and a 100% first-attempt pass guarantee.' },
  { icon: '📝', title: 'Resume Building',              desc: '1-on-1 resume review with ATS-optimisation by our dedicated career counseling team.' },
  { icon: '🎯', title: 'Interview Preparation',        desc: 'Mock technical interviews with real-world AWS scenario questions and expert feedback.' },
  { icon: '💼', title: 'Job Support',                  desc: 'Dedicated placement cell with 150+ hiring partners. We work until you are placed.' },
  { icon: '♾️', title: 'Lifetime Access',              desc: 'Lifetime access to recordings, updated content, and our private alumni Slack community.' },
];

export const ROADMAP_PHASES = [
  { label: 'Beginner',     num: 1, items: ['Linux Basics','Networking Fundamentals','Cloud Concepts','AWS Console Setup','IAM & Security','EC2 Basics'] },
  { label: 'Intermediate', num: 2, items: ['S3 & Storage','VPC & Networking','Load Balancers','Auto Scaling','Route 53 & DNS','RDS & Databases'] },
  { label: 'Advanced',     num: 3, items: ['CloudWatch & Monitoring','Docker Fundamentals','Kubernetes Basics','Terraform / IaC','CI/CD Pipelines','Lambda & Serverless'] },
  { label: 'Job Ready',    num: 4, items: ['Real Deployment Projects','AWS Certification Prep','Resume & LinkedIn','Mock Interviews','Job Applications','Placement Support'] },
];

export const CERTIFICATIONS = [
  { icon: '☁',  title: 'AWS Cloud Practitioner',        level: 'Foundational', levelClass: 'level-found', badgeClass: 'cert-gold',   desc: 'The perfect first certification. Covers cloud concepts, core AWS services, security, and pricing fundamentals.' },
  { icon: '🏗️', title: 'Solutions Architect Associate', level: 'Associate',    levelClass: 'level-assoc', badgeClass: 'cert-blue',   desc: 'Design resilient, scalable architectures on AWS. The most in-demand AWS certification in the industry.' },
  { icon: '💻', title: 'AWS Developer Associate',       level: 'Associate',    levelClass: 'level-assoc', badgeClass: 'cert-green',  desc: 'Build and deploy applications using AWS services, SDKs, and modern serverless architectures.' },
  { icon: '⚙️', title: 'SysOps Administrator Associate',level: 'Associate',    levelClass: 'level-assoc', badgeClass: 'cert-purple', desc: 'Deploy, manage, and operate workloads on AWS. Ideal for cloud support and operations roles.' },
];

export const CURRICULUM = [
  { num:'01', title:'Linux & Networking Fundamentals',          lessons:12, hours:8,  topics:['Linux Installation & File System','Shell Scripting Basics','User Management & Permissions','Process Management','TCP/IP Networking','DNS, HTTP/S Protocols','Firewalls & Security Groups','SSH & Remote Access'] },
  { num:'02', title:'AWS Core Services – Compute & Storage',    lessons:18, hours:14, topics:['EC2 Instance Types & Pricing','AMIs & Snapshots','S3 Buckets & Storage Classes','S3 Lifecycle Policies','EBS & EFS Storage','CloudFront CDN','IAM Users, Roles & Policies','MFA & Security Best Practices'] },
  { num:'03', title:'Networking – VPC, Load Balancers & DNS',   lessons:14, hours:11, topics:['VPC Design & Subnets','Internet & NAT Gateways','Application Load Balancer','Network Load Balancer','Auto Scaling Groups','Route 53 Routing Policies','VPC Peering & Transit Gateway','Direct Connect Basics'] },
  { num:'04', title:'Databases – RDS, DynamoDB & ElastiCache',  lessons:10, hours:8,  topics:['RDS Setup & Multi-AZ','Read Replicas & Backups','DynamoDB Tables & Queries','DynamoDB Streams','ElastiCache Redis / Memcached','Aurora Serverless','Database Migration Service','Redshift Basics'] },
  { num:'05', title:'Monitoring, Security & Compliance',        lessons:12, hours:9,  topics:['CloudWatch Metrics & Alarms','CloudTrail & Audit Logs','AWS Config Rules','GuardDuty & Security Hub','AWS WAF & Shield','KMS & Encryption','Secrets Manager','Compliance Frameworks'] },
  { num:'06', title:'Docker, Kubernetes & CI/CD',               lessons:20, hours:18, topics:['Docker Fundamentals','Dockerfile & Image Building','Docker Compose','Kubernetes Architecture','EKS Cluster Setup','Helm Charts','Jenkins & CodePipeline','GitHub Actions CI/CD'] },
  { num:'07', title:'Terraform & Infrastructure as Code',       lessons:14, hours:12, topics:['Terraform Basics & HCL','Providers & Resources','Variables & Outputs','Modules','State Management & Remote Backend','Workspaces','Terraform Cloud','Real-world IaC Projects'] },
  { num:'08', title:'Serverless, Lambda & Modern AWS',          lessons:10, hours:8,  topics:['AWS Lambda Functions','API Gateway','Event-Driven Architecture','SQS & SNS','Step Functions','Serverless Framework','AppSync & GraphQL','Cost Optimization'] },
];

export const PROJECTS = [
  { emoji:'☁️', bg:'proj-aws',    title:'Scalable Web App Hosting',       desc:'Deploy a full-stack web app on EC2 with RDS backend, S3 static assets, and CloudFront CDN.',                              tags:['EC2','RDS','S3','CloudFront'] },
  { emoji:'⚖️', bg:'proj-alb',    title:'Load-Balanced Architecture',     desc:'Build a highly-available 3-tier architecture with ALB, Auto Scaling Groups, and multi-AZ RDS failover.',               tags:['ALB','ASG','VPC','Multi-AZ'] },
  { emoji:'🔄', bg:'proj-ci',     title:'CI/CD Pipeline Setup',           desc:'Build a full DevOps pipeline with CodeCommit, CodeBuild, CodeDeploy, and GitHub Actions integration.',                  tags:['CodePipeline','Jenkins','GitHub Actions'] },
  { emoji:'🏗️', bg:'proj-tf',    title:'Infrastructure as Code',         desc:'Automate entire AWS infrastructure provisioning using Terraform with modules, remote state, and workspaces.',          tags:['Terraform','IAM','VPC','EC2'] },
  { emoji:'🐳', bg:'proj-docker', title:'Containerised App on EKS',       desc:'Containerise a microservices app and deploy to Amazon EKS with Helm and auto-scaling configured.',                      tags:['Docker','EKS','Helm','ECR'] },
  { emoji:'📊', bg:'proj-mon',    title:'Infrastructure Monitoring',      desc:'Set up comprehensive monitoring with CloudWatch dashboards, alarms, SNS alerts, and log analysis.',                     tags:['CloudWatch','SNS','Lambda'] },
];

export const INSTRUCTOR = {
  initials: 'RK',
  name: 'Rajesh Kumar',
  title: 'Senior AWS Solutions Architect | 11+ Years Experience',
  certs: ['AWS Solutions Architect Professional','AWS DevOps Engineer Professional','CKA – Kubernetes Administrator','HashiCorp Terraform Associate','AWS Security Specialty','Azure Administrator Associate'],
  bio: `Rajesh is a Senior Solutions Architect with 11 years of experience designing large-scale cloud infrastructure at companies including Infosys, Wipro, and a Series B SaaS startup. He has personally trained 2,800+ students, with graduates placed at Amazon, Flipkart, Accenture, Capgemini, TCS, and dozens of funded startups. His teaching philosophy centres on real-world application — every concept is tied directly to how it's used on the job.`,
  stats: [
    { num: '2,800+', label: 'Students Trained' },
    { num: '11 Yrs',  label: 'Industry Exp.' },
    { num: '6 Certs', label: 'AWS Certified' },
  ],
};

export const SALARY_ROLES = [
  { role:'Cloud Engineer',            range:'₹8 – 18 LPA',  bar:75 },
  { role:'DevOps Engineer',           range:'₹10 – 22 LPA', bar:82 },
  { role:'AWS Solutions Architect',   range:'₹12 – 28 LPA', bar:92 },
  { role:'Site Reliability Engineer', range:'₹12 – 25 LPA', bar:86 },
  { role:'Cloud Support Associate',   range:'₹5 – 10 LPA',  bar:52 },
];

export const CAREER_ROLES = [
  { icon:'☁️', title:'Cloud Engineer',            desc:'Design & manage AWS infrastructure at scale' },
  { icon:'⚙️', title:'DevOps Engineer',           desc:'Automate deployments & build CI/CD pipelines' },
  { icon:'🛡️', title:'AWS Administrator',         desc:'Manage cloud operations, security & compliance' },
  { icon:'📈', title:'Site Reliability Engineer', desc:'Ensure uptime, performance & system resilience' },
  { icon:'🎧', title:'Cloud Support Associate',   desc:'Technical support role, ideal for freshers' },
];

export const TESTIMONIALS = [
  { text:`I was a non-IT graduate working in a BPO. Within 4 months of joining CloudPath, I cleared my AWS SAA and got placed at Infosys as a Cloud Associate at ₹7.5 LPA. Life-changing!`, name:'Priya Krishnamurthy', role:'Cloud Associate @ Infosys',             initials:'PK', color:'#ff6b1a', badge:'Placed ✓' },
  { text:`Coming from a Java dev background, I wanted DevOps. The curriculum is incredibly hands-on. Got my CKA + AWS certs and landed a DevOps Engineer role at ₹14 LPA.`,                name:'Arjun Mehta',         role:'DevOps Engineer @ Swiggy',              initials:'AM', color:'#6ca0ff', badge:'₹14 LPA ✓' },
  { text:`As a fresh CS graduate with zero cloud experience, I was worried. Rajesh sir explains everything from scratch. Mock interview prep was incredible. Cracked Capgemini for ₹10 LPA.`, name:'Suresh Reddy',     role:'AWS Engineer @ Capgemini',              initials:'SR', color:'#50c864', badge:'Fresher ✓' },
  { text:`The course structure is brilliant — from Linux basics to Kubernetes in 16 weeks. Cleared AWS SAA on the first attempt. My project portfolio stood out in every interview.`,          name:'Nisha Bajaj',       role:'Solutions Architect @ Accenture',       initials:'NB', color:'#a064ff', badge:'Certified ✓' },
  { text:`Best investment I've made. Was stuck at ₹6 LPA for 3 years. After CloudPath I have 3 AWS certs and a ₹18 LPA package at a product company. Terraform and K8s modules are gold.`,   name:'Vikram Nair',       role:'Senior Cloud Engineer @ Razorpay',      initials:'VN', color:'#ff6b6b', badge:'₹18 LPA ✓' },
  { text:`The placement support is real. They personally reached out to companies, prepped me for each interview, and followed up. Got an offer in week 3 of job searching.`,                   name:'Divya Pillai',      role:'Cloud Support @ Amazon',                initials:'DP', color:'#ffc832', badge:'Amazon ✓' },
];

export const PRICING = [
  {
    name:'Starter', desc:'Self-paced with recorded access',
    price:'14,999', orig:'₹24,999', discount:'40% off', featured:false,
    features:[
      { text:'Full Recorded Course',       yes:true },
      { text:'Course Materials & Notes',   yes:true },
      { text:'Community Access',           yes:true },
      { text:'6-Month Access',             yes:true },
      { text:'Live Classes',               yes:false },
      { text:'1-on-1 Mentorship',          yes:false },
      { text:'Placement Support',          yes:false },
    ],
  },
  {
    name:'Pro Placement', desc:'Live training + full job support',
    price:'39,999', orig:'₹64,999', discount:'38% off', featured:true, popular:'🔥 Most Popular',
    features:[
      { text:'Live Weekend Classes',           yes:true },
      { text:'Lifetime Recorded Access',       yes:true },
      { text:'1-on-1 Mentorship (4 sessions)', yes:true },
      { text:'AWS Exam Voucher Guidance',      yes:true },
      { text:'Resume Building',                yes:true },
      { text:'Mock Interviews (3 rounds)',      yes:true },
      { text:'Job Support Until Placed',       yes:true },
    ],
  },
  {
    name:'Corporate / Batch', desc:'For teams & corporate training',
    price:null, customPrice:'Custom Pricing', orig:null, featured:false,
    features:[
      { text:'Custom Batch Scheduling',     yes:true },
      { text:'Dedicated Instructor',        yes:true },
      { text:'Custom Curriculum',           yes:true },
      { text:'Group Discounts (5+ seats)',  yes:true },
      { text:'Progress Tracking Dashboard', yes:true },
      { text:'LMS Integration',             yes:true },
      { text:'Certificate of Completion',   yes:true },
    ],
  },
];

export const FAQS = [
  { q:'Do I need prior experience to join?',           a:'No prior experience required. We start from absolute basics — Linux, networking, and cloud concepts. The course takes complete beginners to job-ready professionals.' },
  { q:'How are the classes conducted?',                a:'Live via Zoom / Google Meet on weekends (Saturday & Sunday, 10 AM – 1 PM IST). All sessions recorded and uploaded within 24 hours. Weekday doubt-clearing sessions also available.' },
  { q:'Is the AWS certification exam cost included?',  a:'The exam voucher cost is not included, but we provide complete guidance on booking and passing. We offer a first-attempt pass guarantee — if you do not pass, we provide additional coaching at no extra cost.' },
  { q:'What is the job placement support like?',       a:'Our dedicated placement team connects you with 150+ hiring partners. We assist with resume optimisation, LinkedIn profile building, job applications, mock interviews, and follow-up until you are placed.' },
  { q:'Can I pay in instalments / EMI?',               a:'Yes! 0% interest EMI from ₹3,333/month for the Pro Placement plan. We accept Razorpay, UPI, Net banking, and all major credit/debit cards.' },
  { q:'How long is the course?',                       a:'The live instructor-led programme is 16 weeks. Self-paced learners get 6-month access to recordings. Pro Placement students get lifetime access to all recordings and future updates.' },
  { q:'What tech setup do I need?',                    a:'A laptop/PC with at least 8 GB RAM and stable internet. You will use a free AWS Free Tier account for all hands-on labs. We guide you through setup in the first class.' },
  { q:'Is there a refund policy?',                     a:'Full refund within 7 days of the first class if you are not satisfied. Pro-rated refunds available up to 30 days. We are confident in the quality of the programme.' },
];

export const FOOTER_LINKS = {
  quickLinks:[
    { label:'Why Choose Us',   href:'#why-us' },
    { label:'Learning Roadmap',href:'#roadmap' },
    { label:'Curriculum',      href:'#curriculum' },
    { label:'Certifications',  href:'#certifications' },
    { label:'Projects',        href:'#projects' },
    { label:'Pricing',         href:'#pricing' },
  ],
  courses:[
    { label:'AWS Cloud Practitioner',       href:'#' },
    { label:'Solutions Architect Associate',href:'#' },
    { label:'DevOps Engineer on AWS',       href:'#' },
    { label:'Kubernetes (CKA)',             href:'#' },
    { label:'Terraform Mastery',            href:'#' },
  ],
  contact:[
    { label:'admissions@cloudpathacademy.in', href:'mailto:admissions@cloudpathacademy.in' },
    { label:'+91 98765 43210',                href:'tel:+919876543210' },
    { label:'WhatsApp Us',                    href:'#' },
    { label:'Bengaluru, Karnataka (Online)',  href:'#' },
  ],
};