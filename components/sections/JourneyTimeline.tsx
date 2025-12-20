'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiBriefcase, FiAward, FiArrowUpRight, FiUser, FiX, FiChevronRight, 
         FiCode, FiBookOpen, FiClipboard, FiServer, FiStar, FiHash, FiMapPin, FiLink, FiClock,
         FiLayers, FiMonitor, FiCpu, FiDatabase } from 'react-icons/fi';

interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  icon: React.ElementType;
  type: string;
  color: string;
  logo?: string; // Optional logo URL for organizations
}

const timelineData: TimelineItem[] = [
  {
    id: 'tenxDev',
    year: '2025-08 - Present',
    title: 'Software Engineer',
    subtitle: 'Ten X Development',
    location: 'Remote',
    logo: '/images/companyLogo/txdlogo.png',
    description: 'At TenX, I joined as an IT Intern, where I focused on creating full-stack application projects that supported internal operations by applying prompt engineering and leveraging optimized AI-driven results. My role combined technical problem-solving with innovative application development to enhance internal business processes.',
    achievements: [
      'Designed and developed internal full-stack applications tailored to company needs, ensuring functionality, scalability, and user-centric design',
      'Leveraged prompt engineering to optimize AI-assisted workflows, generating efficient and reliable outputs that streamlined development tasks',
      'Utilized modern full-stack technologies to build production-ready solutions aligned with organizational goals and internal standards',
      'Collaborated with IT teams and other departments to deliver solutions that improved internal efficiency and addressed practical operational challenges'
    ],
    technologies: ['Full-Stack Development', 'Prompt Engineering', 'AI Integration', 'React', 'Node.js', 'Python', 'Cloud Services'],
    icon: FiCpu,
    type: 'work',
    color: 'cyan'
  },
  {
    id: 'pngIntern',
    year: '2025-06 - 2025-09',
    title: 'Software Engineer Intern',
    subtitle: 'Procter & Gamble',
    location: 'Philippines · Hybrid',
    logo: '/images/companyLogo/pg_logo.webp',
    description: 'At Procter & Gamble (P&G), I joined as a Software Engineer Intern under Beauty IT, where I contributed to enterprise-level development projects that combined technical innovation with business impact. My primary responsibility was designing and implementing a loyalty microservice for the SK-II brand, leveraging the MERN Stack to deliver a scalable, reliable, and future-proof solution.',
    achievements: [
      'Designed and developed a loyalty microservice for SK-II, ensuring scalability, maintainability, and seamless integration with existing systems',
      'Utilized the MERN Stack (MongoDB, ExpressJS, ReactJS, NodeJS) to build production-ready solutions in line with enterprise development standards',
      'Collaborated with cross-functional teams within Beauty IT, gaining exposure to large-scale system architecture and agile workflows',
      'Honored to present my work alongside Sunil Singh, VP of Information Technology, an experience that sharpened both my technical and professional growth'
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN Stack', 'Microservices', 'Enterprise Software', 'Agile'],
    icon: FiDatabase,
    type: 'work',
    color: 'blue'
  },
  {
    id: 'ethosbytes',
    year: '2025-01 - 2025-06',
    title: 'Software Developer Intern',
    subtitle: 'Ethos Bytes',
    location: 'New South Wales, Australia',
    logo: '/images/companyLogo/ethos_bytes_logo.png',
    description: 'At Ethos Bytes, I\'ve had the opportunity to work across a range of web-based and backend-focused projects contributing to scalable, secure, and user-centered applications. As a full-stack developer, I navigate both frontend and backend responsibilities while collaborating closely with cross-functional teams.',
    achievements: [
      'Led and contributed to full-cycle development of web applications using React.js for the frontend and Python-based frameworks such as Django, Flask, and FastAPI on the backend',
      'Designed and implemented RESTful APIs, integrated third-party services, and ensured backend performance, security, and scalability supporting real-time business use cases',
      'Collaborated in agile teams to build and maintain enterprise-grade systems, contributing to code reviews, architectural decisions, and continuous deployment pipelines (CI/CD)'
    ],
    technologies: ['React.js', 'Python', 'Django', 'Flask', 'FastAPI', 'RESTful APIs', 'CI/CD', 'Agile', 'Git'],
    icon: FiServer,
    type: 'work',
    color: 'green'
  },
  {
    id: 'befiedFullstack',
    year: '2024-01 - 2025-01',
    title: 'Full-stack Developer',
    subtitle: 'BEfied',
    location: 'Singapore, Singapore',
    logo: '/images/companyLogo/befied_logo.jpg',
    description: 'At BeFied, I serve in a cross-functional capacity that blends software engineering, system architecture, and project leadership. As a Full-Stack Developer, I am responsible for driving the development of scalable digital solutions while ensuring effective team collaboration and delivery.',
    achievements: [
      'Lead and manage multiple software projects from conception to deployment, overseeing timelines, technical design, task delegation, and coordination across the development team',
      'Design and implement full-stack applications using modern technologies such as React.js (frontend), Node.js and Express (backend), and Python for supporting backend services and data processing tasks',
      'Architect system components and API integrations that are scalable, secure, and maintainable tailored to business requirements and user needs',
      'Foster agile collaboration across teams, ensuring smooth communication between developers, product managers, and stakeholders throughout the development lifecycle'
    ],
    technologies: ['React.js', 'Node.js', 'Express', 'Python', 'MongoDB', 'RESTful APIs', 'System Architecture', 'Project Management', 'Agile'],
    icon: FiLayers,
    type: 'work',
    color: 'purple'
  },
  {
    id: 'befiedFrontend',
    year: '2023-06 - 2024-01',
    title: 'Frontend Developer',
    subtitle: 'BEfied',
    location: 'Singapore, Singapore · Remote',
    logo: '/images/companyLogo/befied_logo.jpg',
    description: 'At BeFied, I began as a Frontend Developer, where I contributed to building responsive, performant Single Page Applications (SPAs). Over time, I transitioned into a Full-Stack Developer role, taking on broader responsibilities that span project management, software architecture, and end-to-end development.',
    achievements: [
      'Developed and maintained feature-rich SPAs with a strong emphasis on usability, performance, and scalability',
      'Built modular, reusable UI components using ReactJS, implemented dynamic functionality with JavaScript (ES6+), and ensured responsive design using HTML5, CSS3/SCSS',
      'Integrated frontend with backend services using JSON for seamless data exchange and Node.js for server-side operations',
      'Focused on accessibility, cross-browser compatibility, and user-centric design principles'
    ],
    technologies: ['React.js', 'JavaScript', 'ES6+', 'HTML5', 'CSS3', 'SCSS', 'JSON', 'Node.js', 'Responsive Design'],
    icon: FiCode,
    type: 'work',
    color: 'amber'
  }
];

interface TypeIconProps {
  type: string;
}

const TypeIcon = ({ type }: TypeIconProps) => {
  // In our implementation, type is actually the item.id
  const item = timelineData.find(item => item.id === type);
  
  if (!item) {
    // Default fallback if item not found
    return (
      <div className="p-3 rounded-full flex items-center justify-center bg-gray-500/20">
        <FiBriefcase className="w-6 h-6 text-white" />
      </div>
    );
  }
  
  // Get color based on the item's ID
  const getIconColor = () => {
    switch (item.id) {
      case 'tenxDev':
        return '#22d3ee'; // Cyan for TenX
      case 'pngIntern':
        return '#60a5fa'; // Blue for P&G - match center node
      case 'ethosbytes':
        return '#34d399'; // Green for Ethos Bytes - match center node
      case 'befiedFullstack':
        return '#c084fc'; // Purple for BeFied Fullstack - match center node
      case 'befiedFrontend':
        return '#fbbf24'; // Amber for BeFied Frontend - match center node
      default:
        return '#ffffff';
    }
  };
  
  // Use the same background style as the center node
  const iconStyle = {
    background: `radial-gradient(circle at center, ${
      item.id === 'tenxDev' ? 'rgba(34, 211, 238, 0.3)' :
      item.id === 'pngIntern' ? 'rgba(59, 130, 246, 0.3)' : 
      item.id === 'ethosbytes' ? 'rgba(16, 185, 129, 0.3)' :
      item.id === 'befiedFullstack' ? 'rgba(139, 92, 246, 0.3)' :
      item.id === 'befiedFrontend' ? 'rgba(251, 191, 36, 0.3)' :
      'rgba(16, 185, 129, 0.3)'
    }, transparent 70%)`,
    boxShadow: '0 0 8px rgba(255, 255, 255, 0.2)'
  };
  
  // Use the item's icon
  const IconComponent = item.icon;
  
  return (
    <div className="p-3 rounded-full flex items-center justify-center" style={iconStyle}>
      <IconComponent className="w-6 h-6" style={{ color: getIconColor() }} />
    </div>
  );
};

interface TimelineCardProps {
  item: TimelineItem;
  index: number;
  onClick: () => void;
}

interface TimelineModalProps {
  item: TimelineItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const TimelineCard = ({ item, index, onClick }: TimelineCardProps) => {
  // Determine if this card should be on the left or right side
  const isEven = index % 2 === 0;
  
  return (
    <div className="flex w-full items-center relative">
      {/* Left side content */}
      <div className={`w-full md:w-5/6 lg:w-5/12 mx-auto lg:mx-0 ${!isEven && 'hidden lg:block'} relative z-10`}>
        {isEven && (
          <motion.div
            whileHover={{ 
              y: -3, 
              scale: 1.01, 
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
              borderColor: 'rgba(56, 189, 248, 0.3)'
            }}
            initial={{ opacity: 0, x: -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.25, 0.1, 0.25, 1.0],
              opacity: { duration: 0.8 },
              y: { duration: 0.5 }
            }}
            className="relative cursor-pointer p-4 sm:p-6 rounded-2xl transition-all duration-300
              backdrop-blur-sm border hover:border-primary/50
              hover:shadow-lg hover:shadow-primary/10 card-fade-in ml-auto mr-0 text-right bg-dark-100/80 z-20"
            style={{
              background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9))',
              borderImage: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)) 1',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.07)'
            }}
            onClick={onClick}
          >
            {/* Top badge for type */}
            <div className="absolute -top-3 left-5 rounded-full px-3 py-1 text-xs font-bold" 
              style={{
                background: item.type === 'work' ? 'rgba(59, 130, 246, 0.2)' : 
                         item.type === 'education' ? 'rgba(16, 185, 129, 0.2)' : 
                         'rgba(139, 92, 246, 0.2)',
                color: item.type === 'work' ? '#3b82f6' : 
                     item.type === 'education' ? '#10b981' : 
                     '#8b5cf6'
              }}
            >
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </div>
            
            {/* Year badge */}
            <div className="absolute -top-3 right-5 bg-primary/90 text-white text-xs font-bold py-1 px-3 rounded-full shadow-md">
              {(() => {
                // Hardcoded values for specific positions to ensure consistency
                if (item.id === 'tenxDev') {
                  return 'Aug 2025 - Present';
                }
                if (item.id === 'pngIntern') {
                  return 'Jun 2025 - Sep 2025';
                }
                if (item.id === 'ethosbytes') {
                  return 'Jan 2025 - Jun 2025';
                }
                if (item.id === 'befiedFullstack') {
                  return 'Jan 2024 - Jan 2025';
                }
                if (item.id === 'befiedFrontend') {
                  return 'Jun 2023 - Jan 2024';
                }
                
                // Fallback to formatted date if needed
                if (!item.year.includes('-')) return item.year;
                
                // Format YYYY-MM to readable format
                if (item.year.includes('-')) {
                  const parts = item.year.split(' - ');
                  const startPart = parts[0].trim();
                  const endPart = parts[1].trim();
                  
                  // Convert YYYY-MM to Month YYYY format
                  const formatDate = (datePart: string) => {
                    if (datePart === 'Present') return 'Present';
                    
                    try {
                      const [year, monthStr] = datePart.split('-');
                      const month = parseInt(monthStr);
                      
                      const monthNames = [
                        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
                      ];
                      
                      return `${monthNames[month-1]} ${year}`;
                    } catch (e) {
                      return datePart; // Return as is if parsing fails
                    }
                  };
                  
                  return `${formatDate(startPart)} - ${formatDate(endPart)}`;
                }
                
                return item.year;
              })()}
            </div>
            
            {/* Duration badge */}
            <div className="absolute -bottom-3 right-5 bg-dark-100/90 border border-primary/20 text-primary/90 text-xs font-medium py-1 px-3 rounded-full shadow-sm">
              {(() => {
                // Parse the year string to calculate duration
                const calculateDuration = (yearString: string) => {
                  if (!yearString || !yearString.includes(' - ')) {
                    return '1 mo';
                  }
                  
                  const [startStr, endStr] = yearString.split(' - ');
                  
                  // Handle specific positions
                  if (yearString.includes('2025-05 - Present')) {
                    // For P&G position
                    const currentDate = new Date();
                    const startDate = new Date(2025, 4); // May 2025 (months are 0-indexed)
                    
                    const months = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + 
                                  (currentDate.getMonth() - startDate.getMonth());
                    
                    return `${months} mos+`;
                  } else if (yearString.includes('2024-06 - 2024-12')) {
                    // For Ethos Bytes position - 7 months
                    return '7 mos';
                  } else if (yearString.includes('2023-10 - 2024-01')) {
                    // For BeFied Full-stack - 4 months
                    return '4 mos';
                  } else if (yearString.includes('2023-07 - 2023-10')) {
                    // For BeFied Frontend - 4 months
                    return '4 mos';
                  }
                  
                  // Generic calculation as fallback
                  try {
                    const [startYear, startMonthStr] = startStr.split('-');
                    const startMonth = parseInt(startMonthStr);
                    
                    let endYear, endMonth;
                    
                    if (endStr === 'Present') {
                      const now = new Date();
                      endYear = now.getFullYear();
                      endMonth = now.getMonth() + 1; // 1-indexed month
                    } else {
                      [endYear, endMonth] = endStr.split('-').map(num => parseInt(num));
                    }
                    
                    const monthDiff = (endYear - parseInt(startYear)) * 12 + 
                                    (endMonth - startMonth) + 1; // inclusive of start and end month
                    
                    if (monthDiff >= 12) {
                      const years = Math.floor(monthDiff / 12);
                      const months = monthDiff % 12;
                      return months > 0 
                        ? `${years} yr${years > 1 ? 's' : ''} ${months} mo${months > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}` 
                        : `${years} yr${years > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}`;
                    } else {
                      return `${monthDiff} mo${monthDiff > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}`;
                    }
                  } catch (e) {
                    // If parsing fails for any reason, return specific durations based on position
                    if (item.id === 'tenxDev') return '5 mos+';
                    if (item.id === 'pngIntern') return '4 mos';
                    if (item.id === 'ethosbytes') return '6 mos';
                    if (item.id === 'befiedFullstack') return '1 yr 1 mo';
                    if (item.id === 'befiedFrontend') return '8 mos';
                    return '3 mos'; // Default fallback
                  }
                };
                
                return calculateDuration(item.year);
              })()}
            </div>
            
            <div className="mt-6">
              {/* Title with icon and logo */}
              <div className="flex items-center mb-2 flex-row-reverse">
                <div className="flex items-center flex-row-reverse">
                  <div className="ml-2">
                    <TypeIcon type={item.id} />
                  </div>
                  {item.logo && (
                    <div className="mr-1 w-6 h-6 bg-white/5 rounded-md p-0.5 flex items-center justify-center border border-white/10">
                      <img 
                        src={item.logo} 
                        alt={`${item.subtitle} logo`}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}
                </div>
                <div className="mr-2">
                  <h3 className="font-bold text-base text-white">
                    {item.title || item.subtitle}
                  </h3>
                  {item.title && <p className="text-gray-400 text-xs font-normal mt-0.5">{item.subtitle}</p>}
                </div>
              </div>
              
              {/* Location and Time on a single horizontal line */}
              <div className="flex items-center mt-3 text-sm text-gray-400 justify-end">
                <div className="flex items-center">
                  <FiMapPin className="mr-1" />
                  <span>{item.location}</span>
                </div>
                <span className="mx-2">•</span>
                <div className="flex items-center">
                  <FiClock className="mr-1" />
                  <span>
                    {(() => {
                      // Use hardcoded durations that match the badge duration
                      if (item.id === 'tenxDev') return '5 mos+';
                      if (item.id === 'pngIntern') return '4 mos';
                      if (item.id === 'ethosbytes') return '6 mos';
                      if (item.id === 'befiedFullstack') return '1 yr 1 mo';
                      if (item.id === 'befiedFrontend') return '8 mos';
                      
                      if (!item.year.includes('-')) return '1 mo';
                      
                      const parts = item.year.split(' - ');
                      const startPart = parts[0].trim();
                      const endPart = parts[1].trim();
                      
                      // Calculate duration based on specific dates
                      if (startPart === 'Aug 2025' && endPart === 'Present') return '5 mos+';
                      if (startPart === 'Jun 2025' && endPart === 'Sep 2025') return '4 mos';
                      if (startPart === 'Jan 2025' && endPart === 'Jun 2025') return '6 mos';
                      if (startPart === 'Jan 2024' && endPart === 'Jan 2025') return '1 yr 1 mo';
                      if (startPart === 'Jun 2023' && endPart === 'Jan 2024') return '8 mos';
                      
                      return '3 mos'; // Default fallback
                    })()}
                  </span>
                </div>
              </div>
              
              {/* Description preview */}
              <p className="text-gray-400 text-sm mt-3 line-clamp-2">
                {item.description.substring(0, 80)}...
              </p>
              
              <div className="mt-4 flex items-center justify-between">
                {/* Experience fields tags in a single line with overflow hidden */}
                <div className="flex gap-2 overflow-x-hidden flex-row-reverse">
                  <div className="flex gap-2 flex-row-reverse">
                    {item.technologies.slice(0, 2).map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-0.5 text-xs bg-dark-300/60 text-primary/80 rounded-md border border-primary/10 whitespace-nowrap hover:bg-primary/20 hover:text-primary transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                    {item.technologies.length > 2 && (
                      <span className="px-2 py-0.5 text-xs bg-dark-300/60 text-gray-400 rounded-md border border-white/5 whitespace-nowrap">
                        +{item.technologies.length - 2}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* View More button */}
                <div className="flex justify-end">
                  <motion.button
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className="text-sm md:text-xs flex items-center font-medium text-gray-400 hover:text-white hover:bg-primary/20 py-1 px-2 md:py-0.5 md:px-1.5 rounded-md transition-all duration-200"
                  >
                    <FiArrowUpRight className="mr-1 rotate-180" />
                    View More
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Center timeline dot with improved animation */}
      <div className="w-0 lg:w-2/12 hidden lg:flex justify-center relative z-0">
        {/* Node with white glowing border and floating particle */}
        <motion.div
          whileHover={{ 
            scale: 1.1,
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.8)',
            transition: { 
              type: "spring", 
              stiffness: 400, 
              damping: 15,
              duration: 0.3
            }
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 300,
              damping: 20,
              duration: 0.5
            }
          }}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark-200 border-2 border-white/90 shadow-md z-20 flex items-center justify-center relative overflow-hidden timeline-node"
          style={{ 
            boxShadow: '0 0 10px rgba(255, 255, 255, 0.6)',
            background: 'radial-gradient(circle at center, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 1))'
          }}
        >
          {/* Floating particle inside the node */}
          <div className="absolute w-2 h-2 bg-white/70 rounded-full animate-float" 
               style={{ 
                 left: '30%', 
                 top: '30%',
                 boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
                 animationDuration: '3s'
               }}></div>
          <div className="absolute w-1 h-1 bg-white/60 rounded-full animate-float" 
               style={{ 
                 left: '70%', 
                 top: '60%',
                 boxShadow: '0 0 3px rgba(255, 255, 255, 0.6)',
                 animationDuration: '2.5s',
                 animationDelay: '0.5s'
               }}></div>

          {/* Icon with job-specific styling - Using the actual icon from the item */}
          <div className={`w-9 h-9 rounded-full flex items-center justify-center z-10`} style={{
            background: `radial-gradient(circle at center, ${
              item.id === 'tenxDev' ? 'rgba(34, 211, 238, 0.3)' :
              item.id === 'pngIntern' ? 'rgba(59, 130, 246, 0.3)' : 
              item.id === 'ethosbytes' ? 'rgba(16, 185, 129, 0.3)' :
              item.id === 'befiedFullstack' ? 'rgba(139, 92, 246, 0.3)' :
              item.id === 'befiedFrontend' ? 'rgba(251, 191, 36, 0.3)' :
              'rgba(16, 185, 129, 0.3)'
            }, transparent 70%)`
          }}>
            {(() => {
              const IconComponent = item.icon;
              return <IconComponent className="w-6 h-6" style={{
                color: item.id === 'tenxDev' ? '#22d3ee' :
                      item.id === 'pngIntern' ? '#60a5fa' : 
                      item.id === 'ethosbytes' ? '#34d399' :
                      item.id === 'befiedFullstack' ? '#c084fc' :
                      item.id === 'befiedFrontend' ? '#fbbf24' :
                      '#34d399'
              }} />;
            })()}
          </div>
        </motion.div>
      </div>
      
      {/* Mobile timeline node - visible only on mobile/tablet */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-2 lg:hidden z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-8 h-8 rounded-full bg-dark-200 border-2 border-white/90 shadow-md flex items-center justify-center"
          style={{ 
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.6)',
            background: 'radial-gradient(circle at center, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 1))'
          }}
        >
          {(() => {
            const IconComponent = item.icon;
            return <IconComponent className="w-4 h-4" style={{
              color: item.id === 'tenxDev' ? '#22d3ee' :
                    item.id === 'pngIntern' ? '#60a5fa' : 
                    item.id === 'ethosbytes' ? '#34d399' :
                    item.id === 'befiedFullstack' ? '#c084fc' :
                    item.id === 'befiedFrontend' ? '#fbbf24' :
                    '#34d399'
            }} />;
          })()}
        </motion.div>
      </div>
      
      {/* Right side content */}
      <div className={`w-full md:w-5/6 lg:w-5/12 mx-auto lg:mx-0 ${isEven && 'hidden lg:block'} relative z-10`}>
        {!isEven && (
          <motion.div
            whileHover={{ 
              y: -3, 
              scale: 1.01, 
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
              borderColor: 'rgba(56, 189, 248, 0.3)'
            }}
            initial={{ opacity: 0, x: 20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.25, 0.1, 0.25, 1.0],
              opacity: { duration: 0.8 },
              y: { duration: 0.5 }
            }}
            className="relative cursor-pointer p-4 sm:p-6 rounded-2xl transition-all duration-300
              backdrop-blur-sm border hover:border-primary/50
              hover:shadow-lg hover:shadow-primary/10 card-fade-in mr-auto ml-0 text-left bg-dark-100/80 z-20"
            style={{
              background: 'linear-gradient(to bottom right, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.9))',
              borderImage: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05)) 1',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.07)'
            }}
            onClick={onClick}
          >
            {/* Top badge for type */}
            <div className="absolute -top-3 right-5 rounded-full px-3 py-1 text-xs font-bold" 
              style={{
                background: item.type === 'work' ? 'rgba(59, 130, 246, 0.2)' : 
                         item.type === 'education' ? 'rgba(16, 185, 129, 0.2)' : 
                         'rgba(139, 92, 246, 0.2)',
                color: item.type === 'work' ? '#3b82f6' : 
                     item.type === 'education' ? '#10b981' : 
                     '#8b5cf6'
              }}
            >
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </div>
            
            {/* Year badge */}
            <div className="absolute -top-3 left-5 bg-primary/90 text-white text-xs font-bold py-1 px-3 rounded-full shadow-md">
              {(() => {
                // Hardcoded values for specific positions to ensure consistency
                if (item.id === 'tenxDev') {
                  return 'Aug 2025 - Present';
                }
                if (item.id === 'pngIntern') {
                  return 'Jun 2025 - Sep 2025';
                }
                if (item.id === 'ethosbytes') {
                  return 'Jan 2025 - Jun 2025';
                }
                if (item.id === 'befiedFullstack') {
                  return 'Jan 2024 - Jan 2025';
                }
                if (item.id === 'befiedFrontend') {
                  return 'Jun 2023 - Jan 2024';
                }
                
                // Fallback to formatted date if needed
                if (!item.year.includes('-')) return item.year;
                
                // Format YYYY-MM to readable format
                if (item.year.includes('-')) {
                  const parts = item.year.split(' - ');
                  const startPart = parts[0].trim();
                  const endPart = parts[1].trim();
                  
                  // Convert YYYY-MM to Month YYYY format
                  const formatDate = (datePart: string) => {
                    if (datePart === 'Present') return 'Present';
                    
                    try {
                      const [year, monthStr] = datePart.split('-');
                      const month = parseInt(monthStr);
                      
                      const monthNames = [
                        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
                      ];
                      
                      return `${monthNames[month-1]} ${year}`;
                    } catch (e) {
                      return datePart; // Return as is if parsing fails
                    }
                  };
                  
                  return `${formatDate(startPart)} - ${formatDate(endPart)}`;
                }
                
                return item.year;
              })()}
            </div>
            
            {/* Duration badge */}
            <div className="absolute -bottom-3 left-5 bg-dark-100/90 border border-primary/20 text-primary/90 text-xs font-medium py-1 px-3 rounded-full shadow-sm">
              {(() => {
                // Parse the year string to calculate duration
                const calculateDuration = (yearString: string) => {
                  if (!yearString || !yearString.includes(' - ')) {
                    return '1 mo';
                  }
                  
                  const [startStr, endStr] = yearString.split(' - ');
                  
                  // Handle specific positions
                  if (yearString.includes('2025-05 - Present')) {
                    // For P&G position
                    const currentDate = new Date();
                    const startDate = new Date(2025, 4); // May 2025 (months are 0-indexed)
                    
                    const months = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + 
                                  (currentDate.getMonth() - startDate.getMonth());
                    
                    return `${months} mos+`;
                  } else if (yearString.includes('2024-06 - 2024-12')) {
                    // For Ethos Bytes position - 7 months
                    return '7 mos';
                  } else if (yearString.includes('2023-10 - 2024-01')) {
                    // For BeFied Full-stack - 4 months
                    return '4 mos';
                  } else if (yearString.includes('2023-07 - 2023-10')) {
                    // For BeFied Frontend - 4 months
                    return '4 mos';
                  }
                  
                  // Generic calculation as fallback
                  try {
                    const [startYear, startMonthStr] = startStr.split('-');
                    const startMonth = parseInt(startMonthStr);
                    
                    let endYear, endMonth;
                    
                    if (endStr === 'Present') {
                      const now = new Date();
                      endYear = now.getFullYear();
                      endMonth = now.getMonth() + 1; // 1-indexed month
                    } else {
                      [endYear, endMonth] = endStr.split('-').map(num => parseInt(num));
                    }
                    
                    const monthDiff = (endYear - parseInt(startYear)) * 12 + 
                                    (endMonth - startMonth) + 1; // inclusive of start and end month
                    
                    if (monthDiff >= 12) {
                      const years = Math.floor(monthDiff / 12);
                      const months = monthDiff % 12;
                      return months > 0 
                        ? `${years} yr${years > 1 ? 's' : ''} ${months} mo${months > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}` 
                        : `${years} yr${years > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}`;
                    } else {
                      return `${monthDiff} mo${monthDiff > 1 ? 's' : ''}${endStr === 'Present' ? '+' : ''}`;
                    }
                  } catch (e) {
                    // If parsing fails for any reason, return specific durations based on position
                    if (item.id === 'tenxDev') return '5 mos+';
                    if (item.id === 'pngIntern') return '4 mos';
                    if (item.id === 'ethosbytes') return '6 mos';
                    if (item.id === 'befiedFullstack') return '1 yr 1 mo';
                    if (item.id === 'befiedFrontend') return '8 mos';
                    return '3 mos'; // Default fallback
                  }
                };
                
                return calculateDuration(item.year);
              })()}
            </div>
            
            <div className="mt-6">
              {/* Title with icon and logo */}
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  <div className="mr-2">
                    <TypeIcon type={item.id} />
                  </div>
                  {item.logo && (
                    <div className="ml-1 w-6 h-6 bg-white/5 rounded-md p-0.5 flex items-center justify-center border border-white/10">
                      <img 
                        src={item.logo} 
                        alt={`${item.subtitle} logo`}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}
                </div>
                <div className="ml-2">
                  <h3 className="font-bold text-base text-white">
                    {item.title || item.subtitle}
                  </h3>
                  {item.title && <p className="text-gray-400 text-xs font-normal mt-0.5">{item.subtitle}</p>}
                </div>
              </div>
              
              {/* Location and Time on a single horizontal line */}
              <div className="flex items-center mt-3 text-sm text-gray-400">
                <div className="flex items-center">
                  <FiMapPin className="mr-1" />
                  <span>{item.location}</span>
                </div>
                <span className="mx-2">•</span>
                <div className="flex items-center">
                  <FiClock className="mr-1" />
                  <span>
                    {(() => {
                      // Use hardcoded durations that match the badge duration
                      if (item.id === 'tenxDev') return '5 mos+';
                      if (item.id === 'pngIntern') return '4 mos';
                      if (item.id === 'ethosbytes') return '6 mos';
                      if (item.id === 'befiedFullstack') return '1 yr 1 mo';
                      if (item.id === 'befiedFrontend') return '8 mos';
                      
                      if (!item.year.includes('-')) return '1 mo';
                      
                      const parts = item.year.split(' - ');
                      const startPart = parts[0].trim();
                      const endPart = parts[1].trim();
                      
                      // Calculate duration based on specific dates
                      if (startPart === 'Aug 2025' && endPart === 'Present') return '5 mos+';
                      if (startPart === 'Jun 2025' && endPart === 'Sep 2025') return '4 mos';
                      if (startPart === 'Jan 2025' && endPart === 'Jun 2025') return '6 mos';
                      if (startPart === 'Jan 2024' && endPart === 'Jan 2025') return '1 yr 1 mo';
                      if (startPart === 'Jun 2023' && endPart === 'Jan 2024') return '8 mos';
                      
                      return '3 mos'; // Default fallback
                    })()}
                  </span>
                </div>
              </div>
              
              {/* Description preview */}
              <p className="text-gray-400 text-sm mt-3 line-clamp-2">
                {item.description.substring(0, 80)}...
              </p>
              
              <div className="mt-4 flex items-center justify-between">
                {/* Experience fields tags in a single line with overflow hidden */}
                <div className="flex gap-2 overflow-x-hidden">
                  <div className="flex gap-2">
                    {item.technologies.slice(0, 2).map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-0.5 text-xs bg-dark-300/60 text-primary/80 rounded-md border border-primary/10 whitespace-nowrap hover:bg-primary/20 hover:text-primary transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                    {item.technologies.length > 2 && (
                      <span className="px-2 py-0.5 text-xs bg-dark-300/60 text-gray-400 rounded-md border border-white/5 whitespace-nowrap">
                        +{item.technologies.length - 2}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* View More button */}
                <div className="flex">
                  <motion.button
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    className="text-sm md:text-xs flex items-center font-medium text-gray-400 hover:text-white hover:bg-primary/20 py-1 px-2 md:py-0.5 md:px-1.5 rounded-md transition-all duration-200"
                  >
                    View More
                    <FiArrowUpRight className="ml-1" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const TimelineModal = ({ item, isOpen, onClose }: TimelineModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscKey);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);
  
  if (!item) return null;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ 
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
          }}
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-gradient-to-br from-dark-100/95 to-dark-200/95 backdrop-blur-xl border border-white/10 shadow-2xl"
            style={{ margin: 'auto' }}
          >
            <div className="p-8">
            {/* Close button */}
            <motion.button 
              onClick={onClose} 
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
              whileHover={{ rotate: 90, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX className="w-5 h-5" />
            </motion.button>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${
                  item.id === 'tenxDev' ? 'bg-cyan-500/20 text-cyan-400' :
                  item.id === 'pngIntern' ? 'bg-blue-500/20 text-blue-400' : 
                  item.id === 'ethosbytes' ? 'bg-green-500/20 text-green-400' :
                  item.id === 'befiedFullstack' ? 'bg-purple-500/20 text-purple-400' :
                  item.id === 'befiedFrontend' ? 'bg-amber-500/20 text-amber-400' : 
                  'bg-green-500/20 text-green-400'
                }`}>
                  {(() => {
                    const IconComponent = item.icon;
                    return <IconComponent className="w-6 h-6" />;
                  })()}
                </div>
                {item.logo && (
                  <div className="ml-3 w-10 h-10 bg-white/5 rounded-lg p-1 flex items-center justify-center">
                    <img 
                      src={item.logo} 
                      alt={`${item.subtitle} logo`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-white">{item.title || item.subtitle}</h3>
                {item.title && <p className="text-gray-400 text-lg">{item.subtitle}</p>}
              </div>
            </div>
            
            <div className="flex items-center space-x-4 mb-6 text-sm text-gray-400">
              <div className="flex items-center">
                <FiCalendar className="mr-2" />
                <span>{item.year}</span>
              </div>
              <span>•</span>
              <span>{item.location}</span>
            </div>
            
            <p className="text-gray-300 mb-8 leading-relaxed">{item.description}</p>
            
            <div className="mb-8">
              <motion.h4 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="text-xl font-semibold mb-4 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent"
              >
                Key Achievements:
              </motion.h4>
              <ul className="space-y-3">
                {item.achievements.map((achievement: string, i: number) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="flex items-start group"
                  >
                    <div className="p-1 mt-1 mr-3 rounded-full bg-primary/20 text-primary group-hover:bg-primary/40 transition-all duration-300">
                      <FiChevronRight className="w-3 h-3" />
                    </div>
                    <span className="text-white/80 group-hover:text-white transition-colors duration-300">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {item.technologies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h4 className="text-xl font-semibold mb-4 bg-gradient-to-r from-secondary to-rose-400 bg-clip-text text-transparent">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech: string, i: number) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: 0.6 + i * 0.05,
                        scale: { type: "spring", stiffness: 300, damping: 20 }
                      }}
                      className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm hover:bg-primary/20 hover:shadow-md transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const JourneyTimeline = () => {
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleOpenModal = (item: TimelineItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  
  return (
    <section id="experience" className="py-12 md:py-16 lg:py-20 relative">
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.7, 
            ease: [0.25, 0.1, 0.25, 1.0],
            staggerChildren: 0.2
          }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-14"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Experience
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Professional Journey
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-300 max-w-3xl mx-auto text-lg"
          >
            My work experience journey through various roles and companies.
            Click on any milestone to explore detailed information.
          </motion.p>
        </motion.div>
        
        {/* Vertical timeline with alternating items */}
        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line with subtle glow extending to the very bottom - with animation */}
          <motion.div 
            className="absolute left-1/2 top-0 bottom-0 w-[2px] transform -translate-x-1/2 z-0 hidden lg:block"
            initial={{ height: 0, opacity: 0 }}
            whileInView={{ 
              height: "100%", 
              opacity: 1,
              transition: { 
                height: { duration: 1.5, ease: "easeOut" },
                opacity: { duration: 0.8, ease: "easeOut" }
              }
            }}
            viewport={{ once: true }}
            style={{ 
              background: 'rgba(255, 255, 255, 0.7)',
              boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)'
            }}
          ></motion.div>
          
          {/* Mobile/tablet vertical line - full height */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] transform -translate-x-1/2 z-0 lg:hidden"
               style={{ 
                 background: 'rgba(255, 255, 255, 0.7)',
                 boxShadow: '0 0 8px rgba(255, 255, 255, 0.4)'
               }}></div>
               
          {/* Start point at top of timeline - separate from the line */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-white shadow-lg animate-timeline-pulse"
                 style={{ boxShadow: '0 0 20px rgba(255, 255, 255, 0.7)' }}></div>
          </div>
                
          {/* End point at bottom of timeline - separate from the line */}
          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-white shadow-lg animate-timeline-pulse"
                 style={{ boxShadow: '0 0 20px rgba(255, 255, 255, 0.7)' }}></div>
          </div>
          
          {/* Timeline items with staggered fade-in animations */}
          <div className="relative space-y-20 md:space-y-24 lg:space-y-28 stagger-timeline mt-8 mb-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.2,
                  ease: [0.25, 0.1, 0.25, 1.0]
                }}
                className="timeline-item-container relative pt-10 lg:pt-0 z-10"
              >
                <TimelineCard
                  item={item}
                  index={index}
                  onClick={() => handleOpenModal(item)}
                />
              </motion.div>
            ))}
            
            {/* No final dot at the bottom */}
          </div>
        </div>
      </div>
      
      {/* Modal for detailed view */}
      <TimelineModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default JourneyTimeline;
