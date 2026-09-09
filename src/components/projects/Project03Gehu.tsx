"use client";

import { motion } from "motion/react";
import { 
  Bot, 
  Sparkles, 
  Send, 
  GraduationCap, 
  CheckCircle2, 
  FileText, 
  Clock, 
  ArrowRight,
  BookOpen
} from "lucide-react";

export default function Project03Gehu() {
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
            03 / 03
          </span>
          <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-widest opacity-60 uppercase hidden sm:inline-block">
            FEATURED PROJECT
          </span>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* PRIMARY PROJECT HERO VISUAL (65-75% VISUAL ATTENTION)         */}
        {/* Large, beautifully presented digital AI application showcase   */}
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
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>helpdesk.gehu.ac.in</span>
              </div>

              {/* Right: Balance spacer */}
              <div className="w-12 hidden sm:block" />
            </div>

            {/* GEHU AI Helpdesk Application Interface Surface */}
            <div className="w-full rounded-b-xl sm:rounded-b-2xl bg-[#FAFAF9] text-slate-900 overflow-hidden font-display-sans border-t-0 border border-slate-200/60 shadow-inner">
              
              {/* In-App Navigation Bar */}
              <div className="w-full px-5 sm:px-8 py-3.5 sm:py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Brand / Tool Identity */}
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center text-white font-bold text-xs shadow-sm">
                      <Bot className="w-4 h-4 text-[#FFBE18]" />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="font-bold tracking-tight text-sm text-[#0F172A]">GEHU</span>
                      <span className="text-[9px] font-semibold text-slate-500 tracking-wider">AI HELPDESK</span>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-600">
                    <span className="text-slate-900 font-semibold cursor-pointer">Student Assistant</span>
                    <span className="hover:text-slate-900 cursor-pointer">Admissions &amp; FAQs</span>
                    <span className="hover:text-slate-900 cursor-pointer">Examinations</span>
                    <span className="hover:text-slate-900 cursor-pointer">Campus Directory</span>
                  </div>
                </div>

                {/* Right Action & Status */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Instant Answers</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold shadow-sm cursor-pointer hover:bg-slate-800 transition-colors">
                    <GraduationCap className="w-3.5 h-3.5 text-[#FFBE18]" />
                    <span>Student Portal</span>
                  </div>
                </div>
              </div>

              {/* In-App Interactive Chat & Knowledge Assistant Workspace */}
              <div className="p-5 sm:p-8 bg-[#FAFAF9] grid grid-cols-1 md:grid-cols-12 gap-5">
                
                {/* Left Column: Quick Inquiries & Categories */}
                <div className="md:col-span-4 space-y-3">
                  <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono-meta block mb-2">
                      Suggested Inquiries
                    </span>
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/60 text-xs text-[#0F172A] font-medium flex items-center justify-between cursor-pointer">
                        <span>Admissions 2026 Eligibility</span>
                        <ArrowRight className="w-3 h-3 text-amber-700" />
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium flex items-center justify-between cursor-pointer">
                        <span>Semester Fee &amp; Scholarships</span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium flex items-center justify-between cursor-pointer">
                        <span>Hostel &amp; Campus Amenities</span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  {/* Capabilities Pill Card */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#FFBE18]" />
                      <span className="text-xs font-bold text-slate-900 font-mono-meta uppercase">
                        AI Capabilities
                      </span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1.5">
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 24/7 Academic Guidance
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Semantic Intent Matching
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Direct Portal Navigation
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Right Column: Interactive Chat Interface Mockup */}
                <div className="md:col-span-8 flex flex-col justify-between rounded-xl bg-white border border-slate-200/80 shadow-2xs overflow-hidden">
                  
                  {/* Chat Conversation Scroll Area */}
                  <div className="p-5 space-y-4">
                    
                    {/* User Message */}
                    <div className="flex items-start justify-end gap-2.5">
                      <div className="max-w-md p-3.5 rounded-2xl rounded-tr-xs bg-[#0F172A] text-white text-xs leading-relaxed font-medium">
                        What are the eligibility criteria and key deadlines for B.Tech Computer Science admissions?
                      </div>
                      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700 shrink-0">
                        ST
                      </div>
                    </div>

                    {/* AI Assistant Message */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-[#0F172A] flex items-center justify-center text-white shrink-0">
                        <Bot className="w-3.5 h-3.5 text-[#FFBE18]" />
                      </div>
                      <div className="max-w-lg p-4 rounded-2xl rounded-tl-xs bg-[#F8FAFC] border border-slate-200/80 text-xs text-slate-800 leading-relaxed space-y-2">
                        <p className="font-semibold text-slate-900">
                          Here are the B.Tech Computer Science &amp; Engineering admission requirements:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-slate-700">
                          <li><strong>Academic Qualification:</strong> Minimum 60% aggregate in 10+2 with Physics, Chemistry &amp; Mathematics (PCM).</li>
                          <li><strong>Merit / Entrance:</strong> Evaluation based on JEE Main score or GEHU Entrance Examination merit.</li>
                          <li><strong>Scholarships:</strong> Up to 25% tuition fee waiver for Uttarakhand domicile students and merit rankers.</li>
                        </ul>
                        
                        <div className="pt-2 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 font-mono-meta text-[11px] text-slate-700 font-semibold cursor-pointer">
                            <FileText className="w-3 h-3 text-blue-600" /> Download Brochure
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F172A] font-mono-meta text-[11px] text-white font-semibold cursor-pointer">
                            <BookOpen className="w-3 h-3 text-[#FFBE18]" /> Apply Online
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Chat Input Bar */}
                  <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                    <input 
                      type="text" 
                      readOnly 
                      value="Ask about syllabus, faculty, hostel, or exam dates..." 
                      className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-400 focus:outline-none"
                    />
                    <button className="p-2 rounded-lg bg-[#0F172A] text-white cursor-pointer hover:bg-slate-800 transition-colors">
                      <Send className="w-3.5 h-3.5 text-[#FFBE18]" />
                    </button>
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
              GEHU AI HELPDESK
            </h2>
            <p className="font-display-sans text-sm sm:text-base md:text-lg font-medium text-[#1E293B]/80 mt-2">
              Intelligent University Support &amp; Student Inquiry System
            </p>
          </div>

          {/* Right: Minimal Discreet Meta / Tech Stack */}
          <div className="flex flex-col sm:items-end">
            <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#0F172A]/60 uppercase">
              PYTHON · FLASK · AI / NLP · JAVASCRIPT · HTML · CSS
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
