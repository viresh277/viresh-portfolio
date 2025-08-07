import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, Mail, Phone, MapPin, Send, Code, Palette, Database, Globe, Server, Smartphone } from 'lucide-react';

import { collection, addDoc } from 'firebase/firestore';

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

// Initialize Firebase (this would normally be in a separate file)
let db = null;
let initialized = false;

const initFirebase = async () => {
  if (initialized) return db;
  
  try {
    // In a real app, you'd import these from firebase
    // import { initializeApp } from 'firebase/app';
    // import { getFirestore, collection, addDoc } from 'firebase/firestore';
    
    // For demo purposes, we'll simulate the Firebase setup
    console.log('Firebase would be initialized here with config:', firebaseConfig);
    initialized = true;
    
    // Simulate Firestore instance
    db = {
      collection: (name) => ({
        add: async (data) => {
          console.log(`Adding to ${name} collection:`, data);
          return { id: 'mock_doc_' + Date.now() };
        }
      })
    };
    
    return db;
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    throw error;
  }
};

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    // Initialize Firebase when component mounts
    initFirebase().catch(console.error);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: "Scooty Ride",
      description: "A modern ride-sharing platform for scooter rentals with real-time booking and GPS tracking capabilities.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "MongoDB", "Express", "GPS API"],
      liveUrl: "https://scooty-ride.vercel.app/",
      githubUrl: "#",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "CostPilot",
      description: "An intelligent expense tracking and budget management application with data visualization and insights.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Chart.js", "Firebase", "PWA", "Material UI"],
      liveUrl: "https://costpilot-2.onrender.com/",
      githubUrl: "#",
      category: "Finance App"
    },
    {
      id: 3,
      title: "Modern Weather App",
      description: "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather metrics.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Weather API", "Geolocation", "Tailwind CSS", "PWA"],
      liveUrl: "https://modern-weather-webapp.vercel.app/",
      githubUrl: "#",
      category: "Web App"
    }
  ];

  const skills = [
    { name: "React", icon: <Code className="w-6 h-6" />, level: 90 },
    { name: "Node.js", icon: <Server className="w-6 h-6" />, level: 85 },
    { name: "MongoDB", icon: <Database className="w-6 h-6" />, level: 80 },
    { name: "Express.js", icon: <Globe className="w-6 h-6" />, level: 85 },
    { name: "Tailwind CSS", icon: <Palette className="w-6 h-6" />, level: 95 },
    { name: "JavaScript", icon: <Code className="w-6 h-6" />, level: 90 },
    { name: "PWA", icon: <Smartphone className="w-6 h-6" />, level: 75 },
    { name: "Firebase", icon: <Database className="w-6 h-6" />, level: 80 }
  ];

 const saveContactToFirebase = async (contactData) => {
  try {
    const docData = {
      ...contactData,
      timestamp: new Date().toISOString(),
      createdAt: Date.now()
    };

    const docRef = await addDoc(collection(db, 'contacts'), docData);
    console.log('Contact saved with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving contact:', error);
    throw error;
  }
};

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Validate form data
      if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
        throw new Error('Please fill in all fields');
      }

      // Save to Firebase
      const docId = await saveContactToFirebase(formData);
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Show success message
      alert(`Thank you, ${formData.name}! Your message has been saved successfully. I'll get back to you soon.`);
      
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error submitting form:', error);
      alert(`Sorry, there was an error sending your message: ${error.message}. Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20"></div>
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-20 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
            Full Stack Developer
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up">
            Crafting digital experiences with modern technologies
          </p>
          <div className="flex gap-6 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25">
              View My Work
            </button>
            <button className="px-8 py-3 border-2 border-gray-400 rounded-full hover:border-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
              Get In Touch
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className={`transform transition-all duration-1000 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-purple-400">Passionate Developer</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I'm a full-stack developer with a passion for creating intuitive, scalable, and visually appealing web applications. 
                  My expertise spans across modern JavaScript frameworks, backend technologies, and cloud deployment solutions.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  With experience in building everything from ride-sharing platforms to weather applications, 
                  I focus on delivering exceptional user experiences backed by robust, maintainable code.
                </p>
              </div>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-purple-400 group-hover:text-blue-400 transition-colors duration-300">
                          {skill.icon}
                        </span>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: isVisible.about ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 100}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className={`transform transition-all duration-1000 ${isVisible.projects ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={project.id}
                  className={`group relative bg-gray-900 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 transform ${isVisible.projects ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="aspect-video bg-gradient-to-br from-purple-600 to-blue-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                      {project.category}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300 hover:bg-purple-600 hover:text-white transition-all duration-300 cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-sm font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                      <a 
                        href={project.githubUrl}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-400 hover:bg-gray-800 transition-all duration-300 text-sm font-medium"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className={`transform transition-all duration-1000 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 text-purple-400">Let's Work Together</h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    I'm always interested in new opportunities and exciting projects. 
                    Whether you have a question or just want to say hi, feel free to reach out!
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors duration-300">
                    <Mail className="w-6 h-6 text-purple-400" />
                    <span>your.email@example.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors duration-300">
                    <Phone className="w-6 h-6 text-purple-400" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors duration-300">
                    <MapPin className="w-6 h-6 text-purple-400" />
                    <span>Your Location</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all duration-300 text-white placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all duration-300 text-white placeholder-gray-400 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  <Send className="w-5 h-5" />
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitStatus && (
                  <div className={`text-center text-sm ${submitStatus === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                    {submitStatus === 'success' ? 'Message sent successfully!' : 'Failed to send message. Please try again.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 Your Name. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;