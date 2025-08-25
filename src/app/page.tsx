'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  Brain, 
  Code, 
  Database, 
  FileText, 
  Award, 
  GraduationCap, 
  Heart,
  Github,
  Mail,
  Download,
  ArrowRight,
  Smartphone,
  Users,
  Shield,
  Lightbulb,
  Sparkles,
  Star,
  Zap,
  Target,
  Globe,
  TrendingUp
} from 'lucide-react'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
             {/* Animated Background Elements */}
       <div className="fixed inset-0 -z-10">
         <div className="absolute top-20 left-20 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
         <div className="absolute top-40 right-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
         <div className="absolute -bottom-8 left-40 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
       </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-effect z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
                         <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="text-2xl font-bold gradient-text flex items-center gap-2"
             >
               <Sparkles className="text-teal-400" size={24} />
               Esther Mbanzabigwi
             </motion.div>
            <div className="hidden md:flex space-x-8">
              {['home', 'skills', 'projects', 'achievements', 'education', 'vision'].map((section) => (
                <motion.button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                                     className={`capitalize px-4 py-2 rounded-lg transition-all duration-300 ${
                     activeSection === section 
                       ? 'gradient-bg text-white shadow-lg' 
                                               : 'text-gray-700 hover:bg-white/20 hover:text-teal-400'
                   }`}
                >
                  {section}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </nav>

             {/* Hero Section */}
       <section id="home" className="section-padding pt-32 relative">
         <div className="max-w-7xl mx-auto">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="text-center relative z-10"
           >
             {/* Profile Image */}
             <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1, delay: 0.3 }}
               className="mb-8 flex justify-center"
             >
               <div className="relative">
                 <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                   <Image
                     src="/esther-profile.jpg"
                     alt="Esther Mbanzabigwi"
                     width={160}
                     height={160}
                     className="w-full h-full object-cover"
                   />
                 </div>
                 <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                   <Sparkles className="text-white" size={16} />
                 </div>
               </div>
             </motion.div>
            {/* Floating Icons */}
                         <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute top-10 left-10 text-teal-300 opacity-30"
             >
               <Star size={40} />
             </motion.div>
             <motion.div
               animate={{ rotate: -360 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="absolute top-20 right-20 text-emerald-300 opacity-30"
             >
               <Zap size={35} />
             </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="mb-8"
            >
                             <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
                                    <Sparkles className="text-teal-200" size={20} />
                 <span className="text-white font-medium">AI Researcher & Software Engineer</span>
               </div>
            </motion.div>

                         <motion.h1 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.4 }}
               className="text-5xl md:text-7xl font-bold mb-8 text-white text-shadow"
             >
               Hi, I'm{' '}
                                <span className="text-teal-100">Esther Mbanzabigwi</span>
             </motion.h1>
            
                         <motion.p 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.6 }}
               className="text-xl md:text-2xl text-white mb-12 max-w-4xl mx-auto leading-relaxed"
             >
               Software Engineer and AI Researcher passionate about building intelligent solutions for maternal health, mental wellness, and community empowerment in Rwanda and beyond.
             </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
                             <motion.a 
                 href="/Esther_Mbanzabigwi_CV.pdf"
                 download="Esther_Mbanzabigwi_CV.pdf"
                 whileHover={{ scale: 1.05, y: -2 }}
                 whileTap={{ scale: 0.95 }}
                 className="cute-button flex items-center gap-3"
               >
                 <Download size={20} />
                 Download CV
               </motion.a>
                             <motion.button 
                 whileHover={{ scale: 1.05, y: -2 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => scrollToSection('projects')}
                                    className="bg-white text-teal-600 px-8 py-4 rounded-xl hover:bg-teal-50 transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg"
               >
                 View My Work
                 <ArrowRight size={20} />
               </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto"
            >
              {[
                { number: '5+', label: 'Projects', icon: Target },
                { number: '3+', label: 'Years Experience', icon: TrendingUp },
                { number: '100%', label: 'Passion', icon: Heart }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                                     <div className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
                                            <stat.icon className="text-teal-300" size={24} />
                     {stat.number}
                   </div>
                                     <div className="text-white text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding bg-white/95 backdrop-blur-sm relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
                         <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-200 px-6 py-3 rounded-full mb-6"
             >
               <Brain className="text-blue-600" size={24} />
               <span className="text-blue-800 font-semibold">Technical Expertise</span>
             </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Key Skills</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Organized into categories for clarity and expertise demonstration
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
                             {
                 category: 'AI & Machine Learning',
                 skills: ['CNNs', 'NLP', 'Supervised Learning', 'Computer Vision', 'Data Augmentation', 'Model Optimization'],
                 icon: Brain,
                 color: 'from-blue-500 to-blue-600'
               },
               {
                 category: 'Software Development',
                 skills: ['React Native', 'React.js', 'Python', 'Strapi', 'SQLite', 'Streamlit'],
                 icon: Code,
                 color: 'from-blue-400 to-blue-500'
               },
               {
                 category: 'Data Handling',
                 skills: ['EDA', 'Feature Engineering', 'Visualization', 'Dataset Preprocessing'],
                 icon: Database,
                 color: 'from-blue-600 to-blue-700'
               },
               {
                 category: 'Research & Writing',
                 skills: ['Academic Writing (APA 7th)', 'Proposals', 'Policy Analysis'],
                 icon: FileText,
                 color: 'from-blue-500 to-blue-600'
               },
               {
                 category: 'Other Skills',
                 skills: ['Cloud Deployment', 'API Development (Swagger/Postman)', 'UI/UX Prototyping (Figma)'],
                 icon: Globe,
                 color: 'from-blue-400 to-blue-500'
               }
            ].map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                     style={{ background: `linear-gradient(135deg, ${category.color.split(' ')[0]}, ${category.color.split(' ')[1]})` }}>
                </div>
                                   <div className="relative cute-card p-8">
                     <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${category.color} text-white mb-6`}>
                       <category.icon size={32} />
                     </div>
                     <h3 className="text-2xl font-bold mb-6 text-gray-800">{category.category}</h3>
                     <div className="space-y-3">
                       {category.skills.map((skill, skillIndex) => (
                         <motion.div
                           key={skill}
                           initial={{ opacity: 0, x: -20 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           transition={{ duration: 0.5, delay: index * 0.1 + skillIndex * 0.1 }}
                           viewport={{ once: true }}
                           className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors"
                         >
                           <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full"></div>
                           <span className="font-medium">{skill}</span>
                         </motion.div>
                       ))}
                     </div>
                   </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding bg-gradient-to-br from-gray-50 to-white relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
                         <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-200 px-6 py-3 rounded-full mb-6"
             >
               <Target className="text-blue-600" size={24} />
               <span className="text-blue-800 font-semibold">Featured Projects</span>
             </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Major Projects</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Showcasing top projects with impact statements and technical implementations
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'WoundTrack: C-Section Recovery Assistant',
                description: 'Mobile app using CNN-based wound classification to support Rwandan mothers in recovery.',
                tech: ['React Native', 'Strapi', 'Python AI model'],
                impact: 'Helps prevent maternal complications in rural and urban areas.',
                icon: Smartphone,
                                 color: 'from-blue-500 to-blue-600',
                 gradient: 'from-blue-50 to-blue-100'
               },
               {
                 title: 'Pregnancy Tracking App',
                 description: 'ML-powered app trained on EMR data (117,069 women, 25 hospitals).',
                 tech: ['Real-time doctor connectivity', 'Appointment scheduling', 'Group chats', 'Offline mode'],
                 impact: 'Strengthens maternal healthcare access in Rwanda.',
                 icon: Heart,
                 color: 'from-blue-400 to-blue-500',
                 gradient: 'from-blue-50 to-blue-100'
               },
               {
                 title: 'AI-Powered C-Section Wound Detection Proposal',
                 description: 'Research proposal aligning AI with maternal health.',
                 tech: ['Research Design', 'AI Integration', 'Healthcare Policy'],
                 impact: 'Bridges gap between technology and women\'s healthcare in developing regions.',
                 icon: Brain,
                 color: 'from-blue-600 to-blue-700',
                 gradient: 'from-blue-50 to-blue-100'
               },
               {
                 title: 'Single Mothers in Rwanda Research',
                 description: 'In-depth analysis of challenges and support systems from pregnancy through childbirth.',
                 tech: ['CBT-based mobile app integration', 'Trauma prevention', 'Community research'],
                 impact: 'Prevents trauma transmission and supports vulnerable populations.',
                 icon: Users,
                 color: 'from-blue-500 to-blue-600',
                 gradient: 'from-blue-50 to-blue-100'
               },
               {
                 title: 'MAxO Mental Health NLP Project',
                 description: 'ML/NLP extraction of disease-treatment-diagnosis relationships from mental health literature.',
                 tech: ['NLP', 'Machine Learning', 'Medical Knowledge Extraction'],
                 impact: 'Enhances medical knowledge bases for mental health.',
                 icon: Shield,
                 color: 'from-blue-400 to-blue-500',
                 gradient: 'from-blue-50 to-blue-100'
               }
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                     style={{ background: `linear-gradient(135deg, ${project.color.split(' ')[0]}, ${project.color.split(' ')[1]})` }}>
                </div>
                <div className={`relative bg-gradient-to-br ${project.gradient} p-8 rounded-2xl shadow-lg card-hover border border-gray-100`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${project.color} text-white shadow-lg`}>
                      <project.icon size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{project.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg leading-relaxed">{project.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-800 mb-3 text-lg">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="bg-white/80 backdrop-blur-sm text-gray-700 px-3 py-2 rounded-lg text-sm font-medium shadow-sm border border-gray-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                    <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                      <TrendingUp className="text-green-600" size={20} />
                      Impact:
                    </h4>
                    <p className="text-green-700 text-sm leading-relaxed">{project.impact}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section-padding bg-gradient-to-br from-purple-50 to-pink-50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
                         <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-200 px-6 py-3 rounded-full mb-6"
             >
               <Award className="text-blue-600" size={24} />
               <span className="text-blue-800 font-semibold">Recognition & Awards</span>
             </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Achievements</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Notable accomplishments and recognitions in my professional journey
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                achievement: 'Finalist/Top performer in ML Track (perfect 5/5 readiness)',
                icon: Star,
                                 color: 'from-blue-500 to-blue-600',
                 bgColor: 'from-blue-50 to-blue-100'
               },
               {
                 achievement: 'Built a Streamlit AI demo app with unique branding and healing tips',
                 icon: Zap,
                 color: 'from-blue-400 to-blue-500',
                 bgColor: 'from-blue-50 to-blue-100'
               },
               {
                 achievement: 'Designed CBT-based digital interventions for parenting trauma prevention',
                 icon: Heart,
                 color: 'from-blue-600 to-blue-700',
                 bgColor: 'from-blue-50 to-blue-100'
               },
               {
                 achievement: 'Developed community-driven research supporting children with disabilities in Kirehe',
                 icon: Users,
                 color: 'from-blue-500 to-blue-600',
                 bgColor: 'from-blue-50 to-blue-100'
               }
            ].map((item, index) => (
              <motion.div
                key={item.achievement}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                                 className={`bg-gradient-to-br ${item.bgColor} p-6 rounded-2xl shadow-lg border border-blue-100`}
              >
                <div className="flex items-start gap-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} text-white shadow-lg flex-shrink-0`}>
                    <item.icon size={24} />
                  </div>
                  <p className="text-gray-800 font-medium leading-relaxed">{item.achievement}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section-padding bg-gradient-to-br from-blue-50 to-indigo-50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
                         <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-200 px-6 py-3 rounded-full mb-6"
             >
               <GraduationCap className="text-blue-600" size={24} />
               <span className="text-blue-800 font-semibold">Academic Journey</span>
             </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Education & Training</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Academic background and specialized training in software engineering and AI
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
                             <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
               <div className="relative cute-card p-8">
                <div className="flex items-center gap-4 mb-6">
                                     <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg">
                    <GraduationCap size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">BSc. in Software Engineering</h3>
                </div>
                <div className="space-y-4">
                                     <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
                    <h4 className="font-semibold text-blue-800 mb-2">Capstone Project:</h4>
                    <p className="text-blue-700">C-Section Wound Monitoring System</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium">African Leadership University</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
                             <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
               <div className="relative cute-card p-8">
                <div className="flex items-center gap-4 mb-6">
                                     <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
                    <Brain size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Specialized Training</h3>
                </div>
                <div className="space-y-4">
                                     <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
                                         <h4 className="font-semibold text-blue-800 mb-2">Focus Areas:</h4>
                     <p className="text-blue-700">ML, AI deployment, and research methods</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                                         <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium">Various institutions and online platforms</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="section-padding bg-gradient-to-br from-green-50 to-emerald-50 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
                         <motion.div
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
               className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-blue-200 px-6 py-3 rounded-full mb-6"
             >
               <Lightbulb className="text-blue-600" size={24} />
               <span className="text-blue-800 font-semibold">Future Vision</span>
             </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Vision & Mission</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              My "Why" and future plans for advancing technology in healthcare and community development
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
                             <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
               <div className="relative cute-card p-8 text-center">
                 <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg mx-auto mb-6">
                   <Lightbulb size={40} />
                 </div>
                 <h3 className="text-3xl font-bold mb-6 text-gray-800">My "Why"</h3>
                 <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                   <p className="text-gray-700 text-xl italic leading-relaxed">
                     "I believe technology should heal, empower, and transform communities."
                   </p>
                 </div>
               </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
                             <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
               <div className="relative cute-card p-8">
                 <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg mx-auto mb-6">
                   <Target size={40} />
                 </div>
                 <h3 className="text-3xl font-bold mb-6 text-gray-800 text-center">Future Plans</h3>
                 <div className="space-y-4">
                   {[
                     'Advancing AI in maternal health',
                     'Scaling CBT-support apps',
                     'Building community-driven digital platforms'
                   ].map((plan, index) => (
                     <motion.div
                       key={plan}
                       initial={{ opacity: 0, x: 20 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                       viewport={{ once: true }}
                       className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl"
                     >
                       <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                       <span className="text-gray-700 font-medium text-lg">{plan}</span>
                     </motion.div>
                   ))}
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6"
            >
                             <Mail className="text-blue-300" size={24} />
              <span className="text-white font-semibold">Get In Touch</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Let's Connect</h2>
            <p className="text-gray-300 mb-12 max-w-3xl mx-auto text-lg leading-relaxed">
              Ready to collaborate on projects that make a difference? Let's discuss how we can work together to create impactful solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                             <motion.a 
                 whileHover={{ scale: 1.05, y: -2 }}
                 whileTap={{ scale: 0.95 }}
                 href="mailto:mbanzabigwiesther@gmail.com"
                 className="cute-button flex items-center gap-3"
               >
                 <Mail size={24} />
                 Get In Touch
               </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/esther-mbanzabigwi"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-effect text-white px-10 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-3 font-semibold"
              >
                <Github size={24} />
                View GitHub
              </motion.a>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-gray-400 border-t border-gray-700 pt-8"
            >
              <p>&copy; 2024 Esther Mbanzabigwi. All rights reserved.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
