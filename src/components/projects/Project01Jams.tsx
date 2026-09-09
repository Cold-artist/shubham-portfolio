"use client";

import { motion } from "motion/react";
import { 
  ShieldCheck, 
  HeartHandshake, 
  Stethoscope, 
  Activity, 
  ChevronRight, 
  ShoppingBag, 
  Clock, 
  CheckCircle2 
} from "lucide-react";

export default function Project01Jams() {
  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col items-center select-none">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        
        {/* ------------------------------------------------------------- */}
        {/* TOP ROW: EDITORIAL PROJECT NUMBER INDICATOR                   */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-between items-center mb-6 sm:mb-8 text-[#0F172A]"
        >
          <span className="font-mono-meta text-xs sm:text-sm font-bold tracking-[0.25em] opacity-70 uppercase">
            01 / 03
          </span>
          <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-widest opacity-60 uppercase hidden sm:inline-block">
            FEATURED PROJECT
          </span>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* PRIMARY PROJECT HERO VISUAL (65-75% VISUAL ATTENTION)         */}
        {/* Large, beautifully presented digital product exhibition       */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full group"
        >
          <div className="w-full rounded-2xl sm:rounded-3xl bg-slate-900/10 p-2 sm:p-3 md:p-3.5 backdrop-blur-md shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-500 hover:scale-[1.006] hover:shadow-[0_30px_70px_-15px_rgba(15,23,42,0.22)]">
            
            {/* Browser Top Window Chrome Bar */}
            <div className="w-full rounded-t-xl sm:rounded-t-2xl bg-[#0F172A] px-4 py-3 flex items-center justify-between border-b border-slate-800">
              {/* Left: Window Control Indicators */}
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80 inline-block" />
              </div>

              {/* Center: Minimal Address URL Bar */}
              <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/50 text-[11px] font-mono-meta text-slate-300 font-medium tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>jamshomecare.com</span>
              </div>

              {/* Right: Balance spacer */}
              <div className="w-12 hidden sm:block" />
            </div>

            {/* JAMS Homecare Digital Platform Interface Surface */}
            <div className="w-full rounded-b-xl sm:rounded-b-2xl bg-[#FAFAF9] text-slate-900 overflow-hidden font-display-sans border-t-0 border border-slate-200/60 shadow-inner">
              
              {/* In-App Navigation Bar */}
              <div className="w-full px-5 sm:px-8 py-3.5 sm:py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Brand Logo */}
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center text-white font-bold text-xs shadow-sm">
                      <HeartHandshake className="w-4 h-4 text-[#FFBE18]" />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="font-bold tracking-tight text-sm text-[#0F172A]">JAMS</span>
                      <span className="text-[9px] font-semibold text-slate-500 tracking-wider">HOMECARE</span>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-600">
                    <span className="text-slate-900 font-semibold cursor-pointer">Services</span>
                    <span className="hover:text-slate-900 cursor-pointer">Medical Equipment</span>
                    <span className="hover:text-slate-900 cursor-pointer">Caregivers</span>
                    <span className="hover:text-slate-900 cursor-pointer">About</span>
                  </div>
                </div>

                {/* Right Action Button */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>24/7 Support</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold shadow-sm cursor-pointer hover:bg-slate-800 transition-colors">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Book Care</span>
                  </div>
                </div>
              </div>

              {/* In-App Hero Section */}
              <div className="px-5 sm:px-8 md:px-10 py-7 sm:py-10 bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-100">
                <div className="max-w-3xl">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[11px] font-semibold text-amber-900 mb-3 sm:mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFBE18]" />
                    <span>Certified In-Home Healthcare & Medical Equipment</span>
                  </div>

                  {/* Hero Headline */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-hero-serif font-semibold text-[#0F172A] tracking-tight leading-[1.2] mb-3">
                    Personalized healthcare assistance and verified equipment delivered to your home.
                  </h3>

                  {/* Subtext */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mb-5 sm:mb-6">
                    A comprehensive full-stack ecosystem connecting families with licensed caregivers, verified medical devices, and seamless online scheduling.
                  </p>

                  {/* Action Badges & Features */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-medium text-slate-700">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Verified Professionals</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <Stethoscope className="w-3.5 h-3.5 text-blue-600" />
                      <span>Doctor-Led Care</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                      <Activity className="w-3.5 h-3.5 text-amber-600" />
                      <span>Instant Vital Tracking</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* In-App Showcase Grid: Core Care Services & E-Commerce */}
              <div className="p-5 sm:p-8 bg-[#FAFAF9]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono-meta">
                    Featured Services & Medical Gear
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 hover:text-slate-900 cursor-pointer">
                    View Catalog <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  
                  {/* Service Card 1 */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-3">
                        <HeartHandshake className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Elderly & Palliative Care</h4>
                      <p className="text-xs text-slate-500 leading-normal">
                        24/7 compassionate support, daily living assistance & companionship.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">Custom Plans</span>
                      <span className="text-emerald-700 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Available
                      </span>
                    </div>
                  </div>

                  {/* Service Card 2 */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Professional Nursing</h4>
                      <p className="text-xs text-slate-500 leading-normal">
                        Post-operative recovery, injections, wound dressing & vitals monitoring.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">Licensed Staff</span>
                      <span className="text-emerald-700 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Certified
                      </span>
                    </div>
                  </div>

                  {/* Service Card 3 */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Medical Equipment Rental</h4>
                      <p className="text-xs text-slate-500 leading-normal">
                        Hospital beds, oxygen concentrators, wheelchairs & vital monitors.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">Home Delivery</span>
                      <span className="text-emerald-700 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> In Stock
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* MINIMAL SUPPORTING EDITORIAL TYPOGRAPHY                       */}
        {/* Elegant, clean hierarchy supporting the main visual           */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-[#0F172A]"
        >
          {/* Left: Project Title & Subtitle */}
          <div className="flex flex-col items-start">
            <h2 className="font-hero-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.05] text-[#0A192F]">
              JAMS HOMECARE
            </h2>
            <p className="font-display-sans text-sm sm:text-base md:text-lg font-medium text-[#1E293B]/80 mt-2">
              Full-Stack Healthcare &amp; E-Commerce Platform
            </p>
          </div>

          {/* Right: Minimal Discreet Meta / Tech Stack */}
          <div className="flex flex-col sm:items-end">
            <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#0F172A]/60 uppercase">
              PYTHON · FLASK · POSTGRESQL · CLOUDINARY · RAZORPAY · RENDER
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
