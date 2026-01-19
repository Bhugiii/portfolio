import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'React', level: 95, color: 'from-cyan-400 to-blue-500' },
        { name: 'TypeScript', level: 88, color: 'from-blue-400 to-blue-600' },
        { name: 'Tailwind CSS', level: 92, color: 'from-teal-400 to-cyan-500' },
        { name: 'Next.js', level: 85, color: 'from-gray-600 to-gray-900' },
      ],
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 90, color: 'from-green-400 to-green-600' },
        { name: 'Python', level: 82, color: 'from-yellow-400 to-yellow-600' },
        { name: 'PostgreSQL', level: 78, color: 'from-blue-500 to-indigo-600' },
        { name: 'MongoDB', level: 85, color: 'from-green-500 to-emerald-600' },
      ],
    },
    {
      title: 'Tools & Other',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 92, color: 'from-orange-400 to-red-500' },
        { name: 'Docker', level: 75, color: 'from-blue-400 to-blue-600' },
        { name: 'AWS', level: 70, color: 'from-yellow-500 to-orange-500' },
        { name: 'Figma', level: 80, color: 'from-purple-400 to-pink-500' },
      ],
    },
  ];

  const techIcons = [
    { name: 'React', emoji: '⚛️' },
    { name: 'JavaScript', emoji: '📜' },
    { name: 'Node.js', emoji: '🟢' },
    { name: 'Python', emoji: '🐍' },
    { name: 'Database', emoji: '🗄️' },
    { name: 'Cloud', emoji: '☁️' },
    { name: 'Git', emoji: '🔀' },
    { name: 'Docker', emoji: '🐳' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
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
  };

  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-gray-50 dark:bg-gray-800 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 right-10 w-72 h-72 bg-primary-300/10 dark:bg-primary-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 dark:bg-accent/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
            Skills & Expertise
          </span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Technologies I{' '}
            <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies that I use to build 
            exceptional digital experiences.
          </p>
        </motion.div>

        {/* Floating Tech Icons - Asymmetric */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {techIcons.map((tech, index) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.2, 
                rotate: [0, -10, 10, 0],
                transition: { duration: 0.3 }
              }}
              className="w-16 h-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg flex items-center justify-center text-2xl cursor-pointer hover:shadow-xl transition-shadow"
              style={{ 
                marginTop: index % 2 === 0 ? '0' : '20px',
              }}
            >
              {tech.emoji}
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Grid - Asymmetric Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`bg-white dark:bg-gray-900 rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-shadow ${
                categoryIndex === 1 ? 'lg:-mt-8' : ''
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1, ease: 'easeOut' }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6">
            Also experienced with:
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['REST APIs', 'GraphQL', 'Redux', 'Jest', 'Webpack', 'CI/CD', 'Agile', 'Linux'].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
