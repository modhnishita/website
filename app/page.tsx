"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { 
  ShieldCheck, 
  ChevronDown, 
  ArrowRight, 
  MessageCircle,
  Globe,
  History,
  Building,
  Users,
  Settings,
  Cpu,
  Cloud,
  Database,
  Lock,
  Plus,
  Minus,
  PartyPopper,
  Quote,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { 
    duration: 0.8, 
    ease: [0.22, 1, 0.36, 1] as const 
  }
};

export default function SecurityLanding() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const services = [
    {
      title: "Securing People",
      icon: <Users className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110" size={40} strokeWidth={1.5} />,
      desc: "People are the biggest asset of any organization in terms of value and contribute more than any other business enabler."
    },
    {
      title: "Securing Processes",
      icon: <Settings className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110 group-hover:rotate-45" size={40} strokeWidth={1.5} />,
      desc: "Processes are the step-by-step guide that describes how things are done in the best possible way in the organization."
    },
    {
      title: "Securing Technology",
      icon: <Cpu className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110" size={40} strokeWidth={1.5} />,
      desc: "Automating mundane and repetitive work helps the business in enhancing the outcome by leveraging skills to the utmost level."
    },
    {
      title: "Securing Things",
      icon: <Cloud className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110" size={40} strokeWidth={1.5} />,
      desc: "Objects or sensors which aid in automating processes and get rid of mundane work, playing a pivotal role in achieving goals."
    },
    {
      title: "Securing Data",
      icon: <Database className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110" size={40} strokeWidth={1.5} />,
      desc: "The information and intelligence derived from the efforts of people to make processes automatic and conclusive."
    },
    {
      title: "Securing Operation",
      icon: <Lock className="text-[#00AB59] group-hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.7)] group-hover:scale-110" size={40} strokeWidth={1.5} />,
      desc: "Ensuring integrity, confidentiality, and availability of information assets, requiring vigilance and collaboration."
    }
  ];

  const whyChooseUs = [
    { title: "BUSINESS ORIENTED", content: "We align our cyber security strategies with your specific business goals to ensure seamless operations." },
    { title: "QUALITY CONSCIOUS", content: "Our solutions meet the highest industry standards for data privacy and infrastructure protection." },
    { title: "FOCUS & INNOVATIVE", content: "We leverage cutting-edge AI and GRC frameworks to stay ahead of evolving digital threats." },
    { title: "RESULTS DRIVEN", content: "Measurable protection metrics that build digital trust among your customers and stakeholders." }
  ];

  const stats = [
  { 
    label: "Projects Completed", 
    value: "50+", 
    icon: <PartyPopper size={40} />,
    hover: { scale: 1.3, rotate: [0, -10, 10, -10, 0], filter: "drop-shadow(0 0 15px rgba(52, 211, 153, 0.8))" },
    transition: { duration: 0.4, ease: "easeInOut" as const } // Fixed
  },
  { 
    label: "Customers", 
    value: "40+", 
    icon: <Users size={40} />,
    hover: { scale: 1.3, y: [0, -5, 0], filter: "drop-shadow(0 0 15px rgba(52, 211, 153, 0.8))" },
    transition: { duration: 0.4, ease: "easeInOut" as const } // Fixed
  },
  { 
    label: "Industry Served", 
    value: "13+", 
    icon: <Building size={40} />,
    hover: { scale: 1.2, filter: "drop-shadow(0 0 15px rgba(52, 211, 153, 0.8))" },
    transition: { type: "spring" as const, stiffness: 300, damping: 10 } // Fixed
  }
];

  const testimonials = [
    {
      text: "Securekal (Formerly TransConST) Services and Technologies greatly stepped up our efforts in designing and implementing the Data Privacy Framework. Their competent set of skills and experiences were exactly what we needed.",
      author: "Mr. Sachin Mishra",
      role: "Head Legal and Company Secretary, Tata Consulting Engineers Limited"
    }
  ];

  return (
    <div className="relative min-h-screen w-full selection:bg-[#00AB59]/30 font-sans text-white">
      
      {/* 1. FIXED VIDEO BACKGROUND */}
      <div className="fixed inset-0 -z-50 h-full w-full bg-[#071224]]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-60"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#071224]/80 via-[#0a1930]/40 to-[#071224]" />
      </div>

      {/* --- HERO SECTION --- */}
      <div className="relative h-screen w-full flex flex-col bg-transparent">
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex justify-between items-center px-8 md:px-16 py-8 relative z-50"
        >
          <div className="flex items-center gap-2 cursor-pointer group">
            <ShieldCheck className="text-[#00AB59] group-hover:rotate-12 transition-transform" size={42} />
            <span className="text-3xl md:text-4xl font-black tracking-tighter text-white uppercase">
              SECURE<span className="text-[#00AB59]">KAL</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10 text-base font-black uppercase tracking-[0.18em] text-white">
            <a href="#" className="hover:text-[#00AB59] transition-colors">Home</a>
            <div 
              className="relative flex items-center gap-1 cursor-pointer hover:text-[#00AB59] transition-colors"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              Services <ChevronDown size={18} />
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-4 w-48 bg-[#06101F]/90 backdrop-blur-xl border border-white/10 p-2 rounded-lg"
                  >
                    {['GRC Strategy', 'Vulnerability', 'Cloud Security'].map((sub) => (
                      <div key={sub} className="px-4 py-3 hover:bg-[#00AB59]/10 hover:text-[#00AB59] rounded-md transition-colors cursor-pointer text-sm font-bold">
                        {sub}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a href="#" className="hover:text-[#00AB59] transition-colors">Blog</a>
            <a href="#" className="hover:text-[#00AB59] transition-colors">Contact</a>
          </div>
        </motion.nav>

        <div className="absolute bottom-2 left-0 w-full z-10 flex flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          >
            <motion.button 
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 50px rgba(16, 185, 129, 0.4)",
                backgroundColor: "rgb(52, 211, 153)" 
              }}
              whileTap={{ scale: 0.95 }}
              className="group bg-[#00AB59] text-slate-950 px-8 py-3.5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] flex items-center gap-3 transition-all"
            >
              Discover Now
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col items-center gap-4 cursor-pointer group"
            // Click handler to scroll to the 'about' section
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="text-[9px] uppercase tracking-[0.6em] text-blue-300/70 font-bold group-hover:text-[#00AB59] transition-colors">
              Scroll
            </span>
            <div className="relative w-[1px] h-12 bg-[#F8FCFF]/10 overflow-hidden">
              <motion.div 
                animate={{ 
                  y: [0, 48],
                  opacity: [0, 1, 0] 
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 w-full h-1/2 bg-[#00AB59]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- SECTION 2: ABOUT --- */}
      <section id="about" className="relative z-10 py-32 px-8 md:px-16 border-t border-white/5 bg-[#071224]]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={fadeInUp.initial}
            whileInView={fadeInUp.whileInView}
            viewport={fadeInUp.viewport}
            transition={fadeInUp.transition}
            className="md:sticky md:top-32 space-y-10"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#00AB59]">
                <div className="h-[1px] w-8 bg-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Company Profile</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-none">
                About <span className="text-[#00AB59]">Secure</span>kal.
              </h2>
              <p className="text-[#00AB59]/80 font-bold text-lg tracking-tight">(Formerly TransConST)</p>
            </div>
            We are a One Stop Company, based out of Mumbai, India, offering services and solutions aimed to secure, safeguard, protect and manage your Digital Landscape and Business Enablers - People, Process, Technology, Data and Things, thereby enabling and empowering you to Build Digital Trust among your Customers.
          </motion.div>

          <div className="space-y-8 md:space-y-24">
            <motion.div {...fadeInUp} className="sticky top-32 bg-[#0B1D38]/85 backdrop-blur-md border border-white/10 rounded-3xl p-12 min-h-[300px] shadow-2xl">
              <Globe className="text-[#00AB59] mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-2">Global Presence</h3>
              <p className="text-blue-200/80">Mumbai Based, operating with Global Standards.</p>
            </motion.div>
            <motion.div {...fadeInUp} className="sticky top-40 bg-[#00AB59] rounded-3xl p-12 min-h-[300px] shadow-2xl">
              <History className="text-slate-950 mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-2">Proven Track Record</h3>
              <p className="text text-white tracking">5+ Years of Excellence</p>
            </motion.div>
            <motion.div {...fadeInUp} className="sticky top-48 bg-[#10284A] border border-[#00AB59]/25 rounded-3xl p-12 min-h-[300px] shadow-2xl">
              <Building className="text-[#00AB59] mb-6" size={48} />
              <h3 className="text-2xl font-bold text-white mb-2">Business Resilience</h3>
              <p className="text-blue-200/80">Safeguarding People, Process, and Technology.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: OUR SERVICES --- */}
      <section className="relative z-10 py-32 px-8 md:px-16 bg-[#071224]] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={fadeInUp.initial}
            whileInView={fadeInUp.whileInView}
            viewport={fadeInUp.viewport}
            className="text-center mb-24 space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tighter">
              Our <span className="text-[#00AB59]">Services.</span>
            </h2>
            <div className="h-1 w-20 bg-[#00AB59] mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 [perspective:1500px]">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -15, rotateX: 5, rotateY: 2 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.6,
                  y: { type: "spring", stiffness: 200, damping: 20 }
                }}
                className="group relative bg-[#0B1D38] border border-white/10 p-10 rounded-[2.5rem] [transform-style:preserve-3d] transition-all duration-500 hover:bg-[#10284A] hover:border-[#00AB59]/40 shadow-[0_10px_30px_rgba(0,0,0,0.55)] hover:shadow-[0_20px_50px_rgba(0,171,89,0.18)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="mb-10 p-5 bg-[#16345A] w-fit rounded-2xl group-hover:bg-[#00AB59]/15 transition-all duration-500 group-hover:[transform:translateZ(40px)] [transform-style:preserve-3d]">
                  {service.icon}
                </div>

                <div className="[transform:translateZ(20px)] space-y-4">
                  <h3 className="text-2xl font-black text-white tracking-tight">{service.title}</h3>
                  <p className="text-white/90 leading-relaxed text-base font-medium">
                    {service.desc}
                  </p>
                </div>
                
                <button className="flex items-center gap-2 mt-10 text-[#00AB59] text-sm font-black uppercase tracking-[0.18em] [transform:translateZ(25px)] group-hover:gap-4 transition-all">
                  Learn More <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 4: WHY CHOOSE US --- */}
      <section className="relative z-10 py-32 px-8 md:px-16 bg-[#071224]] border-t border-white/5 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            
            {/* Column 1: Heading */}
            <div className="lg:w-1/4 space-y-8">
              <div className="relative">
                <h2 className="text-8xl md:text-9xl font-bold text-white/5 leading-none absolute -top-16 -left-4 select-none">WHY</h2>
                <h3 className="text-6xl font-bold text-white tracking-tighter relative z-10 leading-[1.1]">
                  Why <br/>Choose Us
                </h3>
              </div>
              <div className="flex items-center gap-4 bg-[#F8FCFF]/5 w-fit px-5 py-3 rounded-full border border-white/10">
                <span className="bg-[#00AB59] text-slate-950 text-[11px] font-black px-2 py-1 rounded uppercase tracking-wider">Vision</span>
                <p className="text-white text-sm font-semibold">Safeguarding digital trust.</p>
              </div>
            </div>

            {/* Column 2: Accordion List */}
            <div className="lg:w-2/4 w-full">
              <div className="space-y-4 border-t border-white/10">
                {whyChooseUs.map((item, idx) => (
                  <div key={idx} className="border-b border-white/10">
                    <button 
                      onClick={() => setOpenAccordion(openAccordion === idx ? null : idx)}
                      className="w-full py-8 flex justify-between items-center text-left group"
                    >
                      <span
                        className={`text-2xl md:text-3xl font-extrabold transition-colors tracking-tight ${
                          openAccordion === idx
                            ? "text-[#00AB59]"
                            : "text-white group-hover:text-[#00AB59]"
                        }`}
                      >
                        {item.title}
                      </span>

                      {openAccordion === idx ? (
                        <Minus className="text-[#00AB59]" size={28} />
                      ) : (
                        <Plus
                          className="text-blue-300/70 group-hover:text-[#00AB59]"
                          size={28}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {openAccordion === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-10 text-white leading-relaxed text-xl font-medium border-l-4 border-[#00AB59]/40 pl-6 ml-1">
                            {item.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Value Proposition Card */}
            <div className="lg:w-1/4 w-full relative">
              <motion.div 
                whileHover={{ y: -5 }}
                className="relative bg-gradient-to-br from-emerald-500/10 to-slate-900 border border-[#00AB59]/25 rounded-[2.5rem] p-10 shadow-2xl h-full flex flex-col justify-center min-h-[400px] overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00AB59]/10 rounded-full blur-3xl -mr-16 -mt-16" />
                
                <div className="relative z-10 space-y-6">
                  <div className="bg-[#00AB59]/20 w-fit p-4 rounded-2xl">
                    <ShieldCheck className="text-[#00AB59]" size={32} />
                  </div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight">
                    Building a <span className="text-[#00AB59]">Secure</span> Future.
                  </h4>
                  <p className="text-slate-300 text-lg leading-relaxed font-light">
                    We offer comprehensive cyber security and data privacy solutions to safeguard your business and build digital trust.
                  </p>
                  <div className="pt-4 flex items-center gap-2 text-[#00AB59] font-bold text-xs uppercase tracking-[0.2em]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00AB59] animate-pulse" />
                    Trusted Partner
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: CORE CAPABILITIES --- */}
      <section className="relative z-10 py-32 px-8 md:px-16 bg-[#071224] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  Expertise in <span className="text-[#00AB59]">Security & GRC.</span>
                </h2>
                <p className="text-blue-200/80 text-lg leading-relaxed">
                  Our core strength lies in bridging the gap between complex regulatory requirements and practical technical security implementation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  "Governance, Risk & Compliance (GRC)",
                  "Vulnerability Assessment & Penetration Testing",
                  "Data Privacy & Protection Frameworks",
                  "Cloud Security Architecture",
                  "Cyber Security Strategy & Consulting"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 bg-[#F8FCFF]/5 p-4 rounded-2xl border border-white/5 group hover:border-[#00AB59]/35 transition-colors"
                  >
                    <div className="bg-[#00AB59]/10 p-2 rounded-lg group-hover:bg-[#00AB59] transition-colors">
                      <CheckCircle2 className="text-[#00AB59] group-hover:text-slate-950" size={20} />
                    </div>
                    <span className="text-white font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-[#00AB59]/20 blur-[120px] rounded-full" />
              <div className="relative bg-[#0B1D38]/80 backdrop-blur-3xl border border-white/10 p-2 rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Cyber Security Concept" 
                  className="rounded-[2.5rem] opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="bg-[#F8FCFF]/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                    <p className="text-white font-bold text-xl mb-1">24/7 Monitoring</p>
                    <p className="text-[#00AB59] text-sm font-medium">Advanced Threat Intelligence</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: IMPACT STATS --- */}
      <section className="relative z-10 py-32 px-8 md:px-16 bg-[#06101F] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center space-y-6 group cursor-default"
              >
                <motion.div 
                  whileHover={stat.hover}
                  transition={stat.transition}
                  className="text-[#00AB59] transition-colors duration-300"
                >
                  {stat.icon}
                </motion.div>
                <div className="space-y-2">
                  <h4 className="text-5xl md:text-6xl font-black text-white tracking-tighter">
                    {stat.value}
                  </h4>
                  <p className="text-blue-200/80 font-bold uppercase tracking-[0.3em] text-[10px]">
                    {stat.label}
                  </p>
                </div>
                <div className="w-12 h-[1px] bg-[#00AB59]/30 group-hover:w-20 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 6: CLIENT'S TESTIMONIALS --- */}
      <section className="relative z-10 py-32 px-8 md:px-16 bg-[#F8FCFF] border-t border-blue-100">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            {...fadeInUp}
            className="text-4xl md:text-5xl font-bold text-lg text-[#071224] text-center mb-20 tracking-tight"
          >
            Client's Testimonials
          </motion.h2>

          <div className="relative grid md:grid-cols-[100px_1fr_150px] gap-8 items-start">
            {/* Quote Icon */}
            <div className="flex justify-center md:justify-start">
              <div className="bg-white p-6 rounded-full">
                <Quote size={40} className="text-slate-300 rotate-180" />
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="space-y-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <p className="text-2xl md:text-3xl text-[#071224] leading-relaxed font-medium">
                    "{testimonials[activeTestimonial].text}"
                  </p>
                  
                  <div className="pt-8 border-t border-blue-100">
                    <h4 className="text-xl font-bold text-lg text-[#071224]">{testimonials[activeTestimonial].author}</h4>
                    <p className="text-[#071224] font-medium">{testimonials[activeTestimonial].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex md:flex-row gap-4 items-center justify-center md:justify-end">
              <button className="p-4 rounded-full border border-blue-100 hover:bg-slate-900 hover:text-white transition-all">
                <ChevronLeft size={24} />
              </button>
              <button className="p-4 rounded-full border border-blue-100 hover:bg-slate-900 hover:text-white transition-all">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 7: CONTACT US --- */}
<section className="relative z-10 py-32 px-8 md:px-16 bg-gradient-to-br from-white via-[#F8FCFF] to-[#EEF8F1] border-t border-[#00AB59]/10">
  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-20 space-y-4">
      <motion.h2
        {...fadeInUp}
        className="text-5xl md:text-6xl font-black text-lg text-[#071224] tracking-tight"
      >
        Contact <span className="text-[#00AB59]">Us.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-lg text-[#071224]/70 font-semibold text-lg"
      >
        Interested in working with us?
      </motion.p>

      <div className="w-24 h-1 bg-[#00AB59] mx-auto rounded-full"></div>
    </div>

    {/* Contact Info Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
      {[
        {
          icon: <Phone size={24} />,
          title: "Call Us",
          detail: "+91 8454 800 476",
          action: "CALL NOW"
        },
        {
          icon: <MapPin size={24} />,
          title: "Office Address",
          detail: "406, Sai Janak Classic, Near Sudhir Phadke Flyover, Borivali West, Mumbai, Maharashtra, India - 400103",
          action: "SEE MAP"
        },
        {
          icon: <Mail size={24} />,
          title: "Email",
          detail: "contactus@securekal.com",
          action: "SAY HELLO"
        }
      ].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -10 }}
          className="flex flex-col items-center text-center p-10 bg-white rounded-3xl border border-[#00AB59]/10 shadow-lg transition-all group hover:border-[#00AB59]/40"
        >
          <div className="bg-[#071224] text-white p-5 rounded-full mb-6 group-hover:bg-[#00AB59] transition-colors shadow-md">
            {item.icon}
          </div>

          <h4 className="text-xl font-black text-lg text-[#071224] mb-3">
            {item.title}
          </h4>

          <p className="text-lg text-[#071224]/75 mb-8 leading-relaxed max-w-[200px] mx-auto text-sm font-semibold">
            {item.detail}
          </p>

          <button className="text-sm md:text-base font-black tracking-[0.15em] uppercase text-lg text-[#071224] border-b-2 border-[#071224] pb-1 hover:text-[#00AB59] hover:border-[#00AB59] transition-all">
            {item.action}
          </button>
        </motion.div>
      ))}
    </div>

    {/* Contact Form */}
    <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-2xl border border-[#00AB59]/10 p-10 md:p-12">
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <label className="text-sm font-black uppercase tracking-[0.15em] text-lg text-[#071224] ml-4">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full bg-[#F8FCFF] border border-blue-100 rounded-2xl px-6 py-4 outline-none focus:border-[#00AB59] transition-all text-lg text-[#071224] placeholder:text-slate-300 placeholder:text-base font-semibold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black uppercase tracking-[0.15em] text-lg text-[#071224] ml-4">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-[#F8FCFF] border border-blue-100 rounded-2xl px-6 py-4 outline-none focus:border-[#00AB59] transition-all text-lg text-[#071224] placeholder:text-slate-300 placeholder:text-base font-semibold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black uppercase tracking-[0.15em] text-lg text-[#071224] ml-4">
            Mobile Number
          </label>
          <input
            type="text"
            placeholder="Enter your Mobile Number"
            className="w-full bg-[#F8FCFF] border border-blue-100 rounded-2xl px-6 py-4 outline-none focus:border-[#00AB59] transition-all text-lg text-[#071224] placeholder:text-slate-300 placeholder:text-base font-semibold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-black uppercase tracking-[0.15em] text-lg text-[#071224] ml-4">
            Select Requirement
          </label>
          <select className="w-full bg-[#F8FCFF] border border-blue-100 rounded-2xl px-6 py-4 outline-none focus:border-[#00AB59] transition-all text-lg text-[#071224] appearance-none font-semibold">
            <option>Securing People</option>
            <option>Securing Processes</option>
            <option>Securing Technology</option>
          </select>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-black uppercase tracking-[0.15em] text-lg text-[#071224] ml-4">
            Message
          </label>
          <textarea
            rows={6}
            placeholder="Enter your message"
            className="w-full bg-[#F8FCFF] border border-blue-100 rounded-2xl px-6 py-4 outline-none focus:border-[#00AB59] transition-all text-lg text-[#071224] placeholder:text-slate-300 placeholder:text-base resize-none font-semibold"
          ></textarea>
        </div>

        <div className="md:col-span-2 flex flex-col md:flex-row justify-between items-center gap-6 mt-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-blue-100 accent-[#00AB59]"
            />
            <span className="text-xs text-lg text-[#071224]/70 font-semibold">
              I understand and agree to the{" "}
              <span className="text-lg text-[#071224] underline">
                Privacy Policy
              </span>{" "}
              of Securekal.
            </span>
          </label>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            className="bg-[#071224] hover:bg-[#00AB59] text-white px-10 py-4 rounded-full font-black text-sm flex items-center gap-3 group transition-all shadow-lg"
          >
            Send Message
            <ArrowRight
              size={18}
              className="group-hover:translate-x-2 transition-transform"
            />
          </motion.button>
        </div>

      </form>
    </div>

  </div>
</section>
            {/* Footer Section */}
      <footer className="bg-[#071224] pt-10 pb-6 px-6 md:px-20 font-sans">
        {/* Back to Top Divider */}
        <div className="flex flex-col items-center mb-16">
          <div className="h-24 w-[1px] bg-gray-300 mb-4"></div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[10px] tracking-[0.2em] uppercase text-gray-600 hover:text-white transition-colors"
          >
            Back to Top
          </button>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-blue-100">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <img src="/logo.jpg" alt="SECUREKAL" className="h-10" />
            <p className="text-lg leading-relaxed text-blue-200/70">
              We are One Stop Company, offering range of cyber security and data privacy services.
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <span className="font-medium text-gray-800">T.</span> +91 8454 800 476
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium text-gray-800">E.</span> contactus@securekal.com
              </p>
            </div>
            <div className="flex gap-4 text-gray-600">
              <FaFacebookF className="cursor-pointer hover:text-blue-600" />
              <FaLinkedinIn className="cursor-pointer hover:text-blue-700" />
              <FaInstagram className="cursor-pointer hover:text-pink-600" />
            </div>
          </div>

          {/* Other Links Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8">Other Links</h4>
            <ul className="space-y-4 text-lg text-blue-200/70">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8">Services</h4>
            <ul className="space-y-4 text-lg text-blue-200/70">
              <li className="hover:text-white cursor-pointer">Securing People</li>
              <li className="hover:text-white cursor-pointer">Securing Process</li>
              <li className="hover:text-white cursor-pointer">Securing Technology</li>
              <li className="hover:text-white cursor-pointer">Securing Things</li>
              <li className="hover:text-white cursor-pointer">Securing Data</li>
              <li className="hover:text-white cursor-pointer">Securing Operation</li>
            </ul>
          </div>

          {/* Policy Links Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-8">Other Links</h4>
            <ul className="space-y-4 text-lg text-blue-200/70">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Work With Us</li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-20 pt-8 border-t border-white/10 text-center text-blue-200/70 text-sm">
          <p>
            Copyright JTN Technologies Private Limited 2024. All rights reserved. 
            Developed By <span className="underline cursor-pointer">....</span>
          </p>
        </div>
      </footer>
      {/* 5. WHATSAPP BUTTON */}
      <motion.a
        whileHover={{ scale: 1.1, rotate: 12 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/yournumber"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[100] bg-[#25D366] p-5 rounded-full shadow-[0_10px_40px_rgba(0,171,89,0.45)] flex items-center justify-center transition-all cursor-pointer"
      >
        <MessageCircle className="text-white w-9 h-9 fill-current" />
      </motion.a>
    </div>
  );
}