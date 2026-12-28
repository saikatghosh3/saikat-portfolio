

import { FileDown, Eye, Download, FileText, Award, GraduationCap, Code2, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { resumeDownloadUrl } from '../../utils/resume';

export const CVDownload = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <section id="resume" className="relative scroll-mt-20 py-16 sm:py-20 overflow-hidden">
      {/* Background - Matching other sections */}
      <div className="absolute inset-0 section-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/5 via-transparent to-transparent" />
      
      {/* Animated Background Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 orb-indigo rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 orb-purple rounded-full blur-2xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
            <FileText className="w-3 h-3 text-indigo-400" />
            <span className="text-indigo-400 text-xs font-medium">RESUME</span>
          </div>
          <div className="mx-auto mb-8 w-fit max-w-full">
            <h2 className="mb-2 text-center text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Download My CV
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="h-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
            />
          </div>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Get a detailed overview of my skills, experience, and professional qualifications
          </p>
        </div>

        {/* Main Card */}
        <div className="group relative">
          {/* Card Glow Effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md" />
          
          <div className="relative backdrop-blur-sm bg-white/5 rounded-2xl border border-white/10 p-5 sm:p-10 hover:border-white/20 transition-all duration-500">
            {/* Stats Row */}
          

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-6 sm:mb-8">
              <a
                href={resumeDownloadUrl}
                className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-medium sm:gap-2 sm:px-6 sm:py-3 sm:rounded-xl sm:text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 group-hover/btn:animate-bounce sm:w-5 sm:h-5" />
                <span className="whitespace-nowrap">Download CV</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
              </a>
              
              <button
                onClick={() => setIsPreviewOpen(!isPreviewOpen)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-medium sm:gap-2 sm:px-6 sm:py-3 sm:rounded-xl sm:text-sm hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all duration-300"
              >
                <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="whitespace-nowrap">{isPreviewOpen ? 'Hide Preview' : 'Quick Preview'}</span>
              </button>
            </div>

            {/* Quick Preview Section */}
            {isPreviewOpen && (
              <div className="relative mt-8 pt-8 border-t border-white/10 animate-fade-in">
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="absolute top-8 right-0 p-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
                
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  CV Highlights
                </h3>
                
                <div className="space-y-6">
                  {/* Latest Position */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10">
                      <Award className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-400 mb-1">Current Position</h4>
                      <p className="text-white">Software Engineer (React.js) at Roxnor, Dhaka, Bangladesh</p>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10">
                      <GraduationCap className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-400 mb-1">Education</h4>
                      <p className="text-white">Bachelor of Technology in Computer Science & Engineering</p>
                      <p className="text-gray-400 text-sm mt-1">Jawaharlal Nehru Technological University, Anantapur</p>
                    </div>
                  </div>

                  {/* Key Skills */}
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10">
                      <Code2 className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-400 mb-3">Technical Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {['JavaScript', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Bootstrap', 'Express.js', 'MySQL', 'PHP', 'Laravel'].map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all duration-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA inside preview */}
                <div className="mt-8 pt-6 text-center">
                  <a
                    href={resumeDownloadUrl}
                    className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    Download full CV for complete details
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* File Format Info */}
        <div className="text-center mt-8">
        
        </div>
      </div>
    </section>
  );
};
