"use client";

import { motion } from "motion/react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  PieChart, 
  Database, 
  Layers, 
  ArrowUpRight,
  Filter
} from "lucide-react";

export default function Project02Retail() {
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
            02 / 03
          </span>
          <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-widest opacity-60 uppercase hidden sm:inline-block">
            FEATURED PROJECT
          </span>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* PRIMARY PROJECT HERO VISUAL (65-75% VISUAL ATTENTION)         */}
        {/* Large, beautifully presented digital analytics exhibition     */}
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
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>analytics.retail-behavior.io</span>
              </div>

              {/* Right: Balance spacer */}
              <div className="w-12 hidden sm:block" />
            </div>

            {/* Retail Customer Intelligence Dashboard Surface */}
            <div className="w-full rounded-b-xl sm:rounded-b-2xl bg-[#FAFAF9] text-slate-900 overflow-hidden font-display-sans border-t-0 border border-slate-200/60 shadow-inner">
              
              {/* In-App Navigation Bar */}
              <div className="w-full px-5 sm:px-8 py-3.5 sm:py-4 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Brand / Tool Identity */}
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center text-white font-bold text-xs shadow-sm">
                      <BarChart3 className="w-4 h-4 text-[#FFBE18]" />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="font-bold tracking-tight text-sm text-[#0F172A]">RETAIL</span>
                      <span className="text-[9px] font-semibold text-slate-500 tracking-wider">ANALYTICS HUB</span>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-600">
                    <span className="text-slate-900 font-semibold cursor-pointer">RFM Segmentation</span>
                    <span className="hover:text-slate-900 cursor-pointer">Cohort Retention</span>
                    <span className="hover:text-slate-900 cursor-pointer">Basket Value</span>
                    <span className="hover:text-slate-900 cursor-pointer">Predictive Churn</span>
                  </div>
                </div>

                {/* Right Action & Status */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60">
                    <Database className="w-3.5 h-3.5 text-blue-600" />
                    <span>SQL Data Lake</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200 cursor-pointer hover:bg-slate-200 transition-colors">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filter Cohort</span>
                  </div>
                </div>
              </div>

              {/* In-App Executive KPI Header */}
              <div className="px-5 sm:px-8 md:px-10 py-7 sm:py-9 bg-gradient-to-b from-white to-[#F8FAFC] border-b border-slate-100">
                <div className="max-w-4xl">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[11px] font-semibold text-blue-900 mb-3 sm:mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>Exploratory Data Analysis &amp; RFM Clustering Model</span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-hero-serif font-semibold text-[#0F172A] tracking-tight leading-[1.2] mb-3">
                    Uncovering consumer purchasing patterns and multi-tier customer lifetime value.
                  </h3>

                  {/* Subtext */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mb-5 sm:mb-6">
                    A comprehensive analytics pipeline processing transactional records to segment high-value shoppers, model purchase recency, and optimize retention strategies.
                  </p>

                  {/* Executive Metric Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                    <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono-meta block mb-1">
                        Champion Segment
                      </span>
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-none">28.4%</span>
                      <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
                        <ArrowUpRight className="w-3 h-3" /> High AOV
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono-meta block mb-1">
                        Avg Purchase Frequency
                      </span>
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-none">4.2x / mo</span>
                      <span className="text-[10px] text-blue-600 font-medium flex items-center gap-0.5 mt-1">
                        Repeat Buyers
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono-meta block mb-1">
                        Retention Index
                      </span>
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-none">82.6%</span>
                      <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
                        <ArrowUpRight className="w-3 h-3" /> +5.8% YoY
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono-meta block mb-1">
                        Churn Risk Score
                      </span>
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-none">14.2%</span>
                      <span className="text-[10px] text-amber-600 font-medium flex items-center gap-0.5 mt-1">
                        Low Attrition
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* In-App Visual Analytics Showcase Grid */}
              <div className="p-5 sm:p-8 bg-[#FAFAF9]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Visual Chart Card 1: RFM Cohort Matrix */}
                  <div className="md:col-span-2 p-4 sm:p-5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-600" />
                          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono-meta">
                            RFM Customer Segmentation Matrix
                          </h4>
                        </div>
                        <span className="text-[11px] font-mono-meta text-slate-400">Recency vs. Frequency</span>
                      </div>

                      {/* Segmentation Visual Matrix Representation */}
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 flex flex-col justify-between h-20">
                          <span className="text-[11px] font-bold text-emerald-900">Champions</span>
                          <span className="text-[10px] text-emerald-700">High Recency · High Spend</span>
                          <div className="w-full bg-emerald-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-emerald-600 h-full w-[85%]" />
                          </div>
                        </div>

                        <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 flex flex-col justify-between h-20">
                          <span className="text-[11px] font-bold text-blue-900">Loyal Shoppers</span>
                          <span className="text-[10px] text-blue-700">Moderate Recency · High Freq</span>
                          <div className="w-full bg-blue-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full w-[68%]" />
                          </div>
                        </div>

                        <div className="p-3 rounded-lg bg-amber-50 border border-amber-100 flex flex-col justify-between h-20">
                          <span className="text-[11px] font-bold text-amber-900">At-Risk Cohort</span>
                          <span className="text-[10px] text-amber-700">Low Recency · Action Required</span>
                          <div className="w-full bg-amber-200 h-1 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full w-[35%]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono-meta">
                      <span>Statistical Clustering: K-Means &amp; Percentile Bins</span>
                      <span className="text-slate-800 font-semibold">98.4% Model Confidence</span>
                    </div>
                  </div>

                  {/* Visual Chart Card 2: Category Distribution */}
                  <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <PieChart className="w-4 h-4 text-amber-600" />
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono-meta">
                          Product Affinity &amp; Spend
                        </h4>
                      </div>

                      <div className="space-y-3 mt-2">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600 font-medium">Home &amp; Lifestyle</span>
                            <span className="text-slate-900 font-bold">42%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-[#0F172A] h-full w-[42%]" />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600 font-medium">Consumer Tech</span>
                            <span className="text-slate-900 font-bold">34%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-[#FFBE18] h-full w-[34%]" />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600 font-medium">Apparel &amp; Gear</span>
                            <span className="text-slate-900 font-bold">24%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full w-[24%]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">Visualization</span>
                      <span className="text-slate-900 font-semibold font-mono-meta">Power BI Report</span>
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
              RETAIL CUSTOMER BEHAVIOR ANALYSIS
            </h2>
            <p className="font-display-sans text-sm sm:text-base md:text-lg font-medium text-[#1E293B]/80 mt-2">
              Customer Segmentation &amp; Business Intelligence Platform
            </p>
          </div>

          {/* Right: Minimal Discreet Meta / Tech Stack */}
          <div className="flex flex-col sm:items-end">
            <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#0F172A]/60 uppercase">
              PYTHON · PANDAS · NUMPY · SQL · POWER BI · MATPLOTLIB · SEABORN
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
