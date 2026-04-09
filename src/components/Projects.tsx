import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

interface Project {
  _id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isServerStarting, setIsServerStarting] = useState(false);

  useEffect(() => {
    const fetchProjects = async (retries = 15) => {
      try {
        // First check if server is healthy
        const healthRes = await fetch(`/api/health?t=${Date.now()}`);
        const healthText = await healthRes.text();
        
        if (healthText.includes("Starting Server...") && retries > 0) {
          setIsServerStarting(true);
          console.log(`Server is still starting up (Health Check). Retrying in 4 seconds... (${retries} retries left)`);
          setTimeout(() => fetchProjects(retries - 1), 4000);
          return;
        }

        setIsServerStarting(false);
        // Now fetch projects
        const res = await fetch(`/api/projects?t=${Date.now()}`);
        const contentType = res.headers.get("content-type");
        
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Server responded with ${res.status}: ${text.substring(0, 100)}`);
        }

        if (!contentType || !contentType.includes("application/json")) {
          const text = await res.text();
          
          // If we receive the "Starting Server..." page or any HTML, retry after a delay
          if ((text.includes("Starting Server...") || text.includes("<!doctype html>")) && retries > 0) {
            console.log(`Server is still starting up or returned HTML. Retrying in 4 seconds... (${retries} retries left)`);
            setTimeout(() => fetchProjects(retries - 1), 4000);
            return;
          }

          console.error("Expected JSON but received:", text.substring(0, 200));
          throw new Error("Expected JSON response from server but received something else.");
        }

        const data = await res.json();
        if (data.success) {
          setProjects(data.data);
          setError(null);
        } else {
          setError(data.message || 'Failed to fetch projects');
        }
      } catch (err: any) {
        console.error("Error fetching projects:", err);
        setError(err.message || 'Could not connect to the server. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    // Initial delay to allow server to start
    const timer = setTimeout(() => fetchProjects(), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleManualRetry = () => {
    setLoading(true);
    setError(null);
    // Trigger the effect again or just call the function if it was defined outside
    window.location.reload(); // Simplest way to retry everything
  };

  return (
    <section id="projects" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black mb-4">FEATURED PROJECTS</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            <p className="text-gray-500 animate-pulse font-medium">
              {isServerStarting ? "Server is warming up, please wait..." : "Connecting to server..."}
            </p>
          </div>
        ) : error ? (
          <div className="text-center py-10 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <p className="font-bold mb-2">Error Loading Projects</p>
            <p className="mb-6 text-sm opacity-80">{error}</p>
            <button 
              onClick={handleManualRetry}
              className="px-6 py-2 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project, idx) => (
              <motion.div 
                key={project._id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white dark:bg-gray-900 rounded-[2rem] overflow-hidden shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 flex flex-col"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                    <div className="flex gap-4">
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all"
                      >
                        <Github size={20} />
                      </a>
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map(tech => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-lg uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
