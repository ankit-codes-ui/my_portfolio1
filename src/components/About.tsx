import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-600/10 dark:bg-blue-400/10 rounded-3xl -rotate-3"></div>
              <img 
                src="./portrait-young-woman-standing-white.jpg" 
                alt="Developer" 
                className="relative rounded-2xl shadow-2xl w-full aspect-[3/4] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-4xl font-black mb-8 leading-tight">
              PASSIONATE ABOUT <br />
              <span className="text-blue-600 dark:text-blue-400">CLEAN CODE</span> & <br />
              USER EXPERIENCE
            </h2>
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Hello! I'm a developer who thrives at the intersection of design and technology. 
                With over 5 years of experience in the MERN stack, I build applications that 
                don't just work—they provide meaningful experiences.
              </p>
              <p>
                My journey started with a curiosity for how things work on the web, which 
                evolved into a career building scalable systems and intuitive interfaces. 
                I believe in writing code that is as elegant as the UI it powers.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">Location</h4>
                  <p>Rajkot, Gujarat</p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">Education</h4>
                  <p>B.Tech. Computer Science and Engineering</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
