import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [isServerStarting, setIsServerStarting] = useState(false);

  const handleSubmit = async (e: React.FormEvent, retries = 15) => {
    if (e) e.preventDefault();
    setStatus('loading');
    try {
      // First check if server is healthy
      const healthRes = await fetch(`/api/health?t=${Date.now()}`);
      const healthText = await healthRes.text();
      
      if (healthText.includes("Starting Server...") && retries > 0) {
        setIsServerStarting(true);
        console.log(`Server is still starting up (Health Check). Retrying in 4 seconds... (${retries} retries left)`);
        setTimeout(() => handleSubmit(null as any, retries - 1), 4000);
        return;
      }

      setIsServerStarting(false);
      // Add timestamp to bypass any potential caching
      const res = await fetch(`/api/contact?t=${Date.now()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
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
          setTimeout(() => handleSubmit(null as any, retries - 1), 4000);
          return;
        }

        console.error("Expected JSON but received:", text.substring(0, 200));
        throw new Error("Expected JSON response from server but received something else.");
      }

      const data = await res.json();
      
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error: any) {
      console.error("Contact form error:", error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-black mb-4">GET IN TOUCH</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                <Mail size={24} />
              </div>
              <div>
                <p className="font-bold">Email</p>
                <p className="text-gray-600 dark:text-gray-400">priyanshi@example.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-bold">Location</p>
                <p className="text-gray-600 dark:text-gray-400">Rajkot, Gujarat</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                <Phone size={24} />
              </div>
              <div>
                <p className="font-bold">Phone</p>
                <p className="text-gray-600 dark:text-gray-400">+91 1234567890</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-900 p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-gray-500">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                    placeholder="Priyanshi R. Solanki"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-gray-500">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                    placeholder="priyanshi@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-gray-500">Message</label>
                <textarea 
                  rows={5} 
                  required
                  value={formData.message} 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/30 disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <div className="flex items-center gap-3">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    <span>{isServerStarting ? "WARMING UP..." : "SENDING..."}</span>
                  </div>
                ) : (
                  <>
                    SEND MESSAGE <Send size={18} />
                  </>
                )}
              </button>

              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-2xl text-center font-bold"
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-2xl text-center font-bold"
                >
                  Oops! Something went wrong. Please try again later.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
