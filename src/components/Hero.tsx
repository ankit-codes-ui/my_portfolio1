import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl px-6"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.5 }}
          className="text-sm font-bold tracking-[0.3em] uppercase mb-4 block text-blue-600 dark:text-blue-400"
        >
          Available for Hire
        </motion.span>
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-[0.9]">
          BUILDING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            DIGITAL
          </span> <br />
          EXPERIENCES
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto font-medium">
          I'm a Full-Stack Developer specializing in building high-performance, 
          accessible, and beautiful web applications.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#projects"
            className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            View My Work
          </a>
          <a 
            href="#contact"
            className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-10 py-4 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
          >
            Let's Talk
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
