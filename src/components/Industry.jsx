"use client";
import React, { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, Building2, Droplets, Utensils, Stethoscope,
  Factory, Laptop, Briefcase, Landmark, Truck, GraduationCap,
  Sparkles, Globe,
} from "lucide-react";
import Image from "next/image";

const industries = [
  {
    title: "Trading",
    fullTitle: "Trading & Import/Export",
    icon: TrendingUp,
    image: "/images/trading.webp",
    subtitle: "Cross-border finance built for volume and velocity.",
    tags: [
      "Retail Trading Companies",
      "Wholesale Distributors",
      "Import/Export Businesses",
      "General Trading Companies",
    ],
  },
  {
    title: "Freezone",
    fullTitle: "Freezone Business",
    icon: Globe,
    image: "/images/freezone.webp",
    subtitle: "Streamlined compliance for international trade zones.",
    tags: [
      "Freezone Entities",
      "Offshore Companies",
      "Branch Offices",
      "Holding Companies",
    ],
  },
  {
    title: "Real Estate",
    fullTitle: "Construction & Real Estate",
    icon: Building2,
    image: "/images/construction.webp",
    subtitle: "Project accounting that keeps pace with every milestone.",
    tags: [
      "Construction Companies",
      "Real Estate Developers",
      "Property Management Firms",
      "Engineering Contractors",
    ],
  },
  {
    title: "Oil & Gas",
    fullTitle: "Oil & Gas Industry",
    icon: Droplets,
    image: "/images/oil.webp",
    subtitle: "Precision reporting for high-stakes energy operations.",
    tags: [
      "Exploration & Production Companies",
      "Oilfield Service Providers",
      "Energy Contractors",
      "Industrial Suppliers",
    ],
  },
  {
    title: "Hospitality",
    fullTitle: "Hospitality & Tourism",
    icon: Utensils,
    image: "/images/hospitality.webp",
    subtitle: "Revenue intelligence from bookings to balance sheet.",
    tags: [
      "Hotels & Hotel Apartments",
      "Restaurants & Cafés",
      "Travel Agencies",
      "Tourism Operators",
    ],
  },
  {
    title: "Healthcare",
    fullTitle: "Healthcare & Medical",
    icon: Stethoscope,
    image: "/images/healthcare.webp",
    subtitle: "Compliant financial systems for patient-first operations.",
    tags: [
      "Clinics & Hospitals",
      "Medical Centers",
      "Pharmacies",
      "Healthcare Service Providers",
    ],
  },
  {
    title: "Manufacturing",
    fullTitle: "Manufacturing & Industrial",
    icon: Factory,
    image: "/images/manufacturing.webp",
    subtitle: "End-to-end costing from raw materials to finished goods.",
    tags: [
      "Factories & Production Units",
      "Industrial Manufacturers",
      "Packaging Companies",
      "Heavy Industry Operators",
    ],
  },
  {
    title: "Technology",
    fullTitle: "Technology & IT",
    icon: Laptop,
    image: "/images/technology.webp",
    subtitle: "Scalable finance for companies moving at startup speed.",
    tags: [
      "Software Companies",
      "IT Service Providers",
      "SaaS Businesses",
      "E-commerce Platforms",
    ],
  },
  {
    title: "Professional",
    fullTitle: "Professional Services",
    icon: Briefcase,
    image: "/images/professional.webp",
    subtitle: "Time-to-invoice tracking and utilization analytics.",
    tags: [
      "Law Firms",
      "Consultancy Firms",
      "Marketing Agencies",
      "Engineering Consultants",
    ],
  },
  {
    title: "Financial",
    fullTitle: "Financial Services",
    icon: Landmark,
    image: "/images/financial.webp",
    subtitle: "Regulatory-ready books for licensed and exempt firms.",
    tags: [
      "Insurance Brokers",
      "Financial Advisory Firms",
      "Investment Companies",
      "Fintech Startups",
    ],
  },
  {
    title: "Logistics",
    fullTitle: "Transportation & Logistics",
    icon: Truck,
    image: "/images/transportation.webp",
    subtitle: "Fleet economics and freight margins at a glance.",
    tags: [
      "Freight & Shipping Companies",
      "Logistics Providers",
      "Cargo & Supply Chain Firms",
      "Transport Operators",
    ],
  },
  {
    title: "Education",
    fullTitle: "Education & Training",
    icon: GraduationCap,
    image: "/images/education.webp",
    subtitle: "Fee management and grant compliance made simple.",
    tags: [
      "Schools & Training Institutes",
      "Coaching Centers",
      "Professional Development Academies",
    ],
  },
  {
    title: "SMEs",
    fullTitle: "SMEs & Startups",
    icon: Sparkles,
    image: "/images/smes.webp",
    subtitle: "Founder-friendly finance that grows with your ambition.",
    tags: [
      "Small & Medium Enterprises",
      "Startups Across All Industries",
      "Freelancers & Entrepreneurs",
    ],
  },
];

// ─── MAIN CONTAINER EXPORT ────────────────────────────────────────────────────
export default function PremiumHorizontalIndustries() {
  const mobileRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const textRevealVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const handleMobileSelect = useCallback((idx) => {
    if (!mobileRef.current) return;
    const card = mobileRef.current.children[idx];
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActiveIndex(idx);
  }, []);

  const handleMobileScroll = useCallback(() => {
    if (!mobileRef.current) return;
    const el = mobileRef.current;
    const w = el.offsetWidth * 0.85 + 24;
    const idx = Math.round(Math.max(0, Math.min(industries.length - 1, el.scrollLeft / w)));
    setActiveIndex(idx);
  }, []);

  return (
    <div>
      {/* ══════════════════ SINGLE COMPACT INDUSTRIES SECTION ══════════════════ */}
      <section className="bg-textsecondary py-12 md:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-8 max-w-4xl"
            variants={textRevealVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h2 className="text-3xl lg:text-4xl font-semibold text-white">
              Industries <span className="relative inline-block text-white pb-2">We Serve</span>
            </h2>
            <p className="text-sm md:text-lg text-white/90 max-w-3xl leading-relaxed mt-2">
              Native financial architectures calibrated specifically for growth-focused markets across the UAE.
            </p>
          </motion.div>

          <div className="flex gap-2 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
            {industries.map((item, idx) => {
              const active = idx === activeIndex;
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleMobileSelect(idx)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0 transition-all duration-200 text-xs font-medium border cursor-pointer"
                  style={{
                    background: active ? "#ffffff" : "rgba(255,255,255,0.12)",
                    color: active ? "#1f626d" : "#ffffff",
                    border: active ? "1px solid #ffffff" : "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  <Icon size={13} strokeWidth={active ? 2 : 1.5} />
                  {item.title}
                </button>
              );
            })}
          </div>

          <div
            ref={mobileRef}
            onScroll={handleMobileScroll}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {industries.map((item, idx) => (
              <div
                key={idx}
                className="snap-center relative flex-shrink-0 h-[340px] sm:h-[380px] rounded-[1.75rem] p-6 flex flex-col justify-between overflow-hidden shadow-md"
                style={{ width: "80vw", maxWidth: 320 }}
              >
                <Image src={item.image} alt={item.fullTitle} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative z-10 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white">
                  <item.icon size={18} />
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-medium text-white mb-1.5">{item.fullTitle}</h3>
                  <p className="text-stone-200 text-xs font-light mb-3">{item.subtitle}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider text-white/90 px-2.5 py-1 bg-white/15 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}