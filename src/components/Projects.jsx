import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with cart, payments, and admin dashboard.',
      longDescription: 'Built with React, Node.js, and PostgreSQL. Features include user authentication, product management, shopping cart, Stripe payments, and a comprehensive admin panel for managing orders and inventory.',
      image: '🛒',
      category: 'fullstack',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      link: '#',
      github: '#',
      color: 'from-blue-500 to-cyan-400',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates.',
      longDescription: 'A Trello-inspired application featuring drag-and-drop boards, real-time collaboration using WebSockets, team management, and deadline tracking with notifications.',
      image: '📋',
      category: 'fullstack',
      tags: ['Next.js', 'Socket.io', 'MongoDB', 'Tailwind'],
      link: '#',
      github: '#',
      color: 'from-purple-500 to-pink-400',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with location-based forecasts.',
      longDescription: 'A modern weather application with animated visualizations, 7-day forecasts, hourly breakdowns, and location-based recommendations. Built with React and integrated with multiple weather APIs.',
      image: '🌤️',
      category: 'frontend',
      tags: ['React', 'Chart.js', 'Weather API', 'CSS'],
      link: '#',
      github: '#',
      color: 'from-orange-500 to-yellow-400',
    },
    {
      id: 4,
      title: 'AI Chat Assistant',
      description: 'Conversational AI interface powered by OpenAI.',
      longDescription: 'An intelligent chatbot with context awareness, conversation history, and customizable personalities. Features streaming responses and markdown support.',
      image: '🤖',
      category: 'fullstack',
      tags: ['Python', 'FastAPI', 'OpenAI', 'React'],
      link: '#',
      github: '#',
      color: 'from-green-500 to-emerald-400',
    },
    {
      id: 5,
      title: 'Portfolio Generator',
      description: 'Tool for developers to create portfolios from JSON.',
      longDescription: 'A no-code platform that generates beautiful portfolio websites from simple JSON configurations. Supports multiple themes, custom domains, and analytics.',
      image: '🎨',
      category: 'frontend',
      tags: ['React', 'Tailwind', 'Framer Motion'],
      link: '#',
      github: '#',
      color: 'from-indigo-500 to-purple-400',
    },
    {
      id: 6,
      title: 'Fitness Tracker',
      description: 'Mobile-first app for tracking workouts and nutrition.',
      longDescription: 'A comprehensive fitness application with workout planning, exercise tracking, nutrition logging, progress photos, and achievement badges. Includes social features for sharing progress.',
      image: '💪',
      category: 'mobile',
      tags: ['React Native', 'Firebase', 'Redux'],
      link: '#',
      github: '#',
      color: 'from-red-500 to-orange-400',
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'mobile', label: 'Mobile' },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, rotate: -2 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section
      id="projects"
      className="relative py-24 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 border border-primary-200/20 dark:border-primary-500/10 rounded-full"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
            Featured Work
          </span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Projects I've{' '}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work showcasing various technologies and problem-solving approaches.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((f) => (
            <motion.button
              key={f.id}
              onClick={() => setFilter(f.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                filter === f.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid - Asymmetric */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                layout
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project)}
                className={`group relative bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow ${
                  index === 0 ? 'lg:col-span-2 lg:row-span-1' : ''
                }`}
              >
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="p-6 lg:p-8">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}
                  >
                    {project.image}
                  </motion.div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Hint */}
                  <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium">
                    <span>View Details</span>
                    <motion.svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </motion.svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <motion.button
                onClick={() => setSelectedProject(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              {/* Header */}
              <div className={`h-32 bg-gradient-to-br ${selectedProject.color} flex items-center justify-center`}>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="text-6xl"
                >
                  {selectedProject.image}
                </motion.span>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <motion.a
                    href={selectedProject.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 bg-gradient-to-r from-primary-500 to-accent text-white text-center rounded-xl font-semibold shadow-lg shadow-primary-500/25"
                  >
                    View Live Demo
                  </motion.a>
                  <motion.a
                    href={selectedProject.github}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-center rounded-xl font-semibold hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
                  >
                    View Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
