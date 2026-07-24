'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Users, 
  HeartHandshake, 
  Building, 
  Scale, 
  ArrowRight,
  Compass
} from 'lucide-react';

interface RoleCard {
  title: string;
  emoji: string;
  icon: React.ComponentType<any>;
  description: string;
  href: string;
  glowColor: string;
  borderColor: string;
}

export default function RoleSelectionPage() {
  const roles: RoleCard[] = [
    {
      title: 'Student',
      emoji: '👨🎓',
      icon: GraduationCap,
      description: 'Track your academic wellness and receive personalized AI guidance.',
      href: '/dashboard/student',
      glowColor: 'rgba(0, 229, 255, 0.15)',
      borderColor: 'border-[#00E5FF]/20 hover:border-[#00E5FF]/50'
    },
    {
      title: 'Faculty',
      emoji: '👩🏫',
      icon: Users,
      description: 'Monitor classroom engagement and identify students needing support.',
      href: '/dashboard/faculty',
      glowColor: 'rgba(124, 58, 237, 0.15)',
      borderColor: 'border-[#7C3AED]/20 hover:border-[#7C3AED]/50'
    },
    {
      title: 'Counselor',
      emoji: '🧑⚕️',
      icon: HeartHandshake,
      description: 'Detect silent disengagement and schedule personalized outreach.',
      href: '/dashboard/counselor',
      glowColor: 'rgba(236, 72, 153, 0.15)',
      borderColor: 'border-[#EC4899]/20 hover:border-[#EC4899]/50'
    },
    {
      title: 'Administrator',
      emoji: '🏫',
      icon: Building,
      description: 'Institution-wide retention monitoring and decision intelligence.',
      href: '/dashboard/admin',
      glowColor: 'rgba(163, 255, 18, 0.15)',
      borderColor: 'border-[#A3FF12]/20 hover:border-[#A3FF12]/50'
    },
    {
      title: 'Policy Maker',
      emoji: '🏛',
      icon: Scale,
      description: 'Simulate university-wide educational policies and financial ROIs.',
      href: '/dashboard/policy',
      glowColor: 'rgba(245, 158, 11, 0.15)',
      borderColor: 'border-[#F59E0B]/20 hover:border-[#F59E0B]/50'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#050816] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans select-none">
      
      {/* Floating Particle Background */}
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -top-40 -left-40 animate-pulse-slow pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -bottom-40 -right-40 animate-pulse-slow pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-8 left-8 z-10">
        <Link 
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-xs font-semibold text-slate-300"
        >
          <Compass className="w-4 h-4 text-primary" />
          Back to Homepage
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-6xl space-y-12 text-center">
        
        {/* Title and Subtitle */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest"
          >
            Role Selection Portal
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tight"
          >
            Choose Your Role
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base text-muted font-medium"
          >
            Every stakeholder sees a personalized AI experience suited to their responsibilities.
          </motion.p>
        </div>

        {/* Roles Grid */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            
            return (
              <motion.div
                key={role.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.03, y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative group"
              >
                {/* Background soft glow card */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
                  style={{ backgroundColor: role.glowColor }}
                />

                <div className={`h-full glassmorphism p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between items-start text-left min-h-[250px] relative z-10 ${role.borderColor}`}>
                  
                  {/* Icon section */}
                  <div className="space-y-4 w-full">
                    <div className="flex justify-between items-center w-full">
                      <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-slate-300 group-hover:text-white transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl">{role.emoji}</span>
                    </div>

                    <div className="space-y-1.5 pt-2">
                      <h3 className="font-extrabold text-lg text-white group-hover:text-primary transition-colors duration-300">
                        {role.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  </div>

                  {/* Navigation trigger button */}
                  <Link
                    href={role.href}
                    className="w-full mt-6 py-2 px-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-xs font-bold text-white flex items-center justify-between transition-all group-hover:bg-primary group-hover:text-black group-hover:border-primary"
                  >
                    Enter Workspace
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Console status footer */}
        <div className="text-[10px] text-muted pt-6 border-t border-white/5 flex items-center justify-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          <span>EduForesight OS Portal &bull; Identity Sync Verified &bull; Release V4.2</span>
        </div>

      </div>

    </div>
  );
}
