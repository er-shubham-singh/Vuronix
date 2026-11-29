import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, EnvelopeIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';

import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import {
  AnimatedBotIcon,
  AnimatedMegaphoneIcon,
  AnimatedPhoneIcon,
  AnimatedSparklesIcon
} from '../components/ui/AnimatedIcons';
import { services } from '../data/services';
import { submitContact, resetContact } from '../Redux/contact/action';

const budgetOptions = [
  { value: '', label: 'Select budget range' },
  { value: '<10k', label: 'Less than ₹10,000' },
  { value: '10k-25k', label: '₹10,000 - ₹25,000' },
  { value: '25k-50k', label: '₹25,000 - ₹50,000' },
  { value: '50k+', label: '₹50,000+' }
];

const serviceOptions = [
  { value: '', label: 'Select service of interest' },
  ...services.map((service) => ({ value: service.id, label: service.title }))
];

export default function Contact() {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    service: '',
    message: ''
  });

  const contactState = useSelector((state) => state.contact);
  const { loading, success, error } = contactState || {
    loading: false,
    success: false,
    error: null
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill name, email and message fields.');
      return;
    }
    dispatch(submitContact(formData));
  };

  useEffect(() => {
    if (success) {
      toast.success('Your message was sent — we will get back to you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '',
        service: '',
        message: ''
      });

      const t = setTimeout(() => {
        dispatch(resetContact());
      }, 2500);

      return () => clearTimeout(t);
    }
  }, [success, dispatch]);

  useEffect(() => {
    if (error) {
      if (error.errors && Array.isArray(error.errors)) {
        error.errors.forEach((er) => toast.error(er));
      } else {
        const message =
          error.message || (error?.data && error.data.message) || 'Submission failed';
        toast.error(message);
      }
    }
  }, [error]);

  return (
    <div className="bg-white dark:bg-[#090D1A] relative transition-colors overflow-x-hidden">
      <ToastContainer position="top-right" autoClose={4000} />

      {loading && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="status"
          aria-busy="true"
          aria-label="Sending message"
        >
          <div className="glass-card rounded-3xl p-6 shadow-xl flex flex-col items-center gap-4 w-11/12 max-w-sm">
            <svg
              className="animate-spin h-10 w-10 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            <div className="text-center">
              <p className="font-semibold text-gray-900 dark:text-white">
                Sending your message...
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Waiting for confirmation from email server
              </p>
            </div>
          </div>
        </div>
      )}

      <PageHero
        badge="Start a Conversation"
        title="Get In"
        highlight="Touch"
        description="Ready to transform your digital presence or scale your marketplace growth? Tell us about your project and get a tailored roadmap."
        stats={[
          { value: '< 24h', label: 'Guaranteed Reply' },
          { value: 'Free', label: '30-Min Discovery Call' },
          { value: 'End-to-End', label: 'Growth Solutions' }
        ]}
      />

      <section className="py-8 sm:py-16 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40 relative overflow-hidden">
        <div className="absolute top-16 right-0 w-72 h-72 bg-indigo-500/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-12 left-0 w-72 h-72 bg-teal-400/15 rounded-full blur-[110px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
          {/* Mobile Instant 1-Tap 3D Action Strip */}
          <div className="lg:hidden grid grid-cols-3 gap-2 mb-5 min-w-0 w-full">
            <a
              href="tel:+919389644165"
              className="glass-card rounded-2xl p-3 flex flex-col items-center text-center border border-indigo-200/70 dark:border-white/10 active:scale-95 transition-transform"
            >
              <span className="animate-icon-3d w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-[0_6px_16px_rgba(79,70,229,0.4)] mb-1.5">
                <AnimatedPhoneIcon className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-extrabold text-gray-900 dark:text-white leading-tight">
                Call Now
              </span>
              <span className="text-[9px] font-semibold text-indigo-600 dark:text-indigo-300 mt-0.5">
                Direct Line
              </span>
            </a>

            <a
              href="https://wa.me/919389644165?text=Hi%20Vuronix,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-3 flex flex-col items-center text-center border border-teal-200/70 dark:border-white/10 active:scale-95 transition-transform"
            >
              <span className="animate-icon-3d w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-[0_6px_16px_rgba(20,184,166,0.4)] mb-1.5">
                <AnimatedBotIcon className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-extrabold text-gray-900 dark:text-white leading-tight">
                WhatsApp
              </span>
              <span className="text-[9px] font-semibold text-teal-600 dark:text-teal-300 mt-0.5">
                Instant Chat
              </span>
            </a>

            <a
              href="mailto:hr@vuronixtechnology.com"
              className="glass-card rounded-2xl p-3 flex flex-col items-center text-center border border-purple-200/70 dark:border-white/10 active:scale-95 transition-transform"
            >
              <span className="animate-icon-3d w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-[0_6px_16px_rgba(168,85,247,0.4)] mb-1.5">
                <AnimatedMegaphoneIcon className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-extrabold text-gray-900 dark:text-white leading-tight">
                Email Us
              </span>
              <span className="text-[9px] font-semibold text-purple-600 dark:text-purple-300 mt-0.5">
                &lt; 24h Reply
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start min-w-0 w-full">
            {/* Contact Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 min-w-0 w-full"
            >
              <TiltCard intensity={3} className="rounded-2xl sm:rounded-3xl w-full min-w-0">
                <div className="relative overflow-hidden glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-indigo-200/70 dark:border-white/10 w-full min-w-0">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500" />

                  <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5 min-w-0">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span className="animate-icon-3d w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-teal-500 text-white flex items-center justify-center shadow-md shrink-0">
                        <AnimatedSparklesIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-base sm:text-2xl font-extrabold text-gray-900 dark:text-white leading-tight truncate">
                          Start Your Project
                        </h2>
                        <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 truncate">
                          Tell us your goal — get a tailored plan
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 border border-teal-200/70 dark:border-teal-500/30 text-teal-700 dark:text-teal-300 text-[10px] font-bold uppercase tracking-wider shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                      Online
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 min-w-0 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 min-w-0 w-full">
                      <Input
                        name="name"
                        label="Full Name *"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                      />
                      <Input
                        name="email"
                        type="email"
                        label="Email Address *"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                      />
                    </div>

                    <Input
                      name="company"
                      label="Company / Brand Name"
                      placeholder="Optional"
                      value={formData.company}
                      onChange={handleChange}
                      className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 min-w-0 w-full">
                      <Select
                        name="budget"
                        label="Project Budget"
                        options={budgetOptions}
                        value={formData.budget}
                        onChange={handleChange}
                        className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                      />
                      <Select
                        name="service"
                        label="Service Needed"
                        options={serviceOptions}
                        value={formData.service}
                        onChange={handleChange}
                        className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                      />
                    </div>

                    <Textarea
                      name="message"
                      label="Project Details *"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your goals, scope, and timeline..."
                      required
                      className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm !rounded-xl !bg-white/90 dark:!bg-slate-900/80"
                    />

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-sheen relative overflow-hidden w-full py-3 sm:py-3.5 px-6 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 text-white font-extrabold text-xs sm:text-sm shadow-[0_10px_28px_rgba(79,70,229,0.35)] hover:shadow-[0_14px_34px_rgba(20,184,166,0.45)] hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? 'Sending...' : 'Send Message →'}
                    </button>
                  </form>

                  {error && !Array.isArray(error?.errors) && (
                    <div className="mt-3 text-xs sm:text-sm text-red-600">
                      {error?.message || 'An error occurred while sending your message.'}
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>

            {/* Right Column: Reach Us, WhatsApp & Micro-Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 space-y-4 sm:space-y-5 min-w-0 w-full"
            >
              {/* Direct Contact Channels (Desktop full display, concise on mobile) */}
              <TiltCard intensity={5} className="rounded-2xl sm:rounded-3xl">
                <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6">
                  <h2 className="text-base sm:text-xl font-extrabold text-gray-900 dark:text-white mb-3.5 sm:mb-5">
                    Direct Channels
                  </h2>

                  <div className="space-y-3 sm:space-y-4">
                    <a
                      href="tel:+919389644165"
                      className="flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-indigo-100/80 dark:border-white/10 hover:border-indigo-400/60 transition-all group"
                    >
                      <div className="animate-icon-3d depth-3d-md w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                        <PhoneIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 depth-3d-sm">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                          Phone · Mon-Sat 9AM-7PM IST
                        </p>
                        <p className="text-sm font-extrabold text-gray-900 dark:text-white truncate">
                          +91 93896 44165
                        </p>
                      </div>
                    </a>

                    <a
                      href="mailto:hr@vuronixtechnology.com"
                      className="flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-teal-100/80 dark:border-white/10 hover:border-teal-400/60 transition-all group"
                    >
                      <div className="animate-icon-3d depth-3d-md w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform">
                        <EnvelopeIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 depth-3d-sm">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-300">
                          Email · Reply &lt; 24 Hours
                        </p>
                        <p className="text-sm font-extrabold text-gray-900 dark:text-white truncate">
                          hr@vuronixtechnology.com
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </TiltCard>

              {/* Consultation Card */}
              <TiltCard intensity={6} className="rounded-2xl sm:rounded-3xl">
                <div className="relative overflow-hidden glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-500" />
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="animate-icon-3d w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0">
                      <CalendarDaysIcon className="h-4 w-4" />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white">
                      Free 30-Min Discovery Call
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
                    Align goals, budget, and timeline directly with our engineering &amp; growth leads on WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/919389644165?text=Hi%20Vuronix,%20I%20would%20like%20to%20schedule%20a%20free%2030-minute%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen relative overflow-hidden w-full block text-center py-2.5 sm:py-3 px-4 rounded-full bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600 text-white font-extrabold text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Schedule Call on WhatsApp →
                  </a>
                </div>
              </TiltCard>

              {/* Micro-Timeline: What to Expect */}
              <TiltCard intensity={5} className="rounded-2xl sm:rounded-3xl">
                <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 bg-gradient-to-br from-indigo-50/85 to-teal-50/85 dark:from-indigo-950/45 dark:to-teal-950/30">
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white mb-3">
                    What to Expect Next
                  </h3>
                  <div className="space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                    {[
                      'Initial response from our team within 24 hours',
                      'Detailed scope & custom roadmap in 2-4 days',
                      'Free 30-min call to align KPIs & milestones',
                      'Transparent pricing with dedicated SLA delivery'
                    ].map((stepText, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-600 to-teal-500 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="leading-snug">{stepText}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
