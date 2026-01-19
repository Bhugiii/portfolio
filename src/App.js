import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Header,
  Home,
  About,
  Skills,
  Projects,
  Contact,
  Footer,
} from './components';

function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
      >
        {/* Header - Fixed Navigation */}
        <Header />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <Home />

          {/* About Section */}
          <About />

          {/* Skills Section */}
          <Skills />

          {/* Projects Section */}
          <Projects />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
