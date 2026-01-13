import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft, CheckCircle2, BookOpen,
  Globe2, FileText, Landmark, Clock, Target, Lightbulb,
  TrendingUp, Award, Users, Sparkles, Star, Zap
} from 'lucide-react';

const LMU = () => {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  const stats = [
    { icon: <Users />, label: "Acceptance Rate", value: "≈10–15%", color: "bg-blue-800" },
    { icon: <TrendingUp />, label: "Avg Tuition", value: "€0–€3k", color: "bg-green-500" },
    { icon: <Award />, label: "Top Fields", value: "CS • Physics • Econ", color: "bg-amber-500" },
    { icon: <Globe2 />, label: "International Students", value: "15%+", color: "bg-blue-500" }
  ];

  const sections = [
    {
      title: "Academic Eligibility",
      icon: <BookOpen className="text-blue-800" />,
      content: [
        { label: "Undergraduate", detail: "Recognized school-leaving certificate equivalent to German Abitur. Studienkolleg may be required." },
        { label: "Graduate / Master’s", detail: "Relevant bachelor’s degree with strong academic record and subject alignment." },
        { label: "German Language", detail: "Most programs require German proficiency (DSH-2 / TestDaF 4x4)." }
      ]
    },
    {
      title: "Standardized Requirements",
      icon: <Globe2 className="text-blue-500" />,
      content: [
        { label: "English Programs", detail: "IELTS 6.5+ or TOEFL iBT 80+ for English-taught programs." },
        { label: "GRE / GMAT", detail: "Generally not required, except for select economics or management programs." },
        { label: "Program Specific", detail: "Some programs require aptitude tests or prior coursework validation." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pb-20 overflow-hidden">
      <motion.div style={{ opacity, scale }} className="relative h-[70vh]">
        <motion.div
          style={{ x: mousePosition.x, y: mousePosition.y }}
          className="absolute inset-0"
        >
          <img
            src="/assets/colleges/lmu.jpg"
            alt="LMU Munich"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-gray-50 dark:to-slate-950" />
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full mb-6 font-bold">
              <Sparkles size={16} className="text-amber-400" />
              German Public Excellence
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-4">
              LMU Munich
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Tradition Meets Research Innovation
            </p>
          </div>
        </div>

        <div className="absolute top-32 left-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/30 text-white px-6 py-3 rounded-full font-bold"
          >
            <ArrowLeft size={20} />
            Back
          </button>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-10 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl"
            >
              <div
                className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-4 text-white`}
              >
                {stat.icon}
              </div>
              <p className="text-3xl font-black">{stat.value}</p>
              <p className="text-xs font-bold text-gray-500 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="max-w-7xl mx-auto px-6"
      >
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                {section.icon}
                <h2 className="text-xl font-black">{section.title}</h2>
              </div>
              <div className="space-y-4">
                {section.content.map((item, i) => (
                  <div key={i}>
                    <p className="text-xs font-black uppercase text-gray-400 flex items-center gap-2">
                      <Zap size={10} />
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LMU;
