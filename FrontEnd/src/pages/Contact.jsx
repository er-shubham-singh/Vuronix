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

const quickTopics = [
  { id: 'web-development', label: 'Website / 3D App' },
  { id: 'ai-integration', label: 'AI & Chatbots' },
  { id: 'marketplace-growth', label: 'Amazon / Flipkart Growth' },
  { id: 'brand-identity', label: 'Brand Identity & Logos' }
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
    <div className="bg-white dark:bg-[#090D1A] relative transition-colors">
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

      <section className="py-10 sm:py-16 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-start">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <TiltCard intensity={3} className="rounded-3xl">
                <div className="glass-card rounded-3xl p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                      Start Your Project
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 text-[10px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                      Online Now
                    </span>
                  </div>

                  {/* Quick Topic Selector Chips */}
                  <div className="mb-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                      Quick Select Topic:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickTopics.map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, service: topic.id }))
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                            formData.service === topic.id
                              ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          {topic.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        name="name"
                        label="Full Name *"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="px-4 py-3"
                      />
                      <Input
                        name="email"
                        type="email"
                        label="Email Address *"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="px-4 py-3"
                      />
                    </div>

                    <Input
                      name="company"
                      label="Company Name"
                      value={formData.company}
                      onChange={handleChange}
                      className="px-4 py-3"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select
                        name="budget"
                        label="Project Budget"
                        options={budgetOptions}
                        value={formData.budget}
                        onChange={handleChange}
                        className="px-4 py-3"
                      />
                      <Select
                        name="service"
                        label="Service Needed"
                        options={serviceOptions}
                        value={formData.service}
                        onChange={handleChange}
                        className="px-4 py-3"
                      />
                    </div>

                    <Textarea
                      name="message"
                      label="Tell us about your project *"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project goals, requirements, and timeline..."
                      required
                      className="px-4 py-3"
                    />

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-sheen relative overflow-hidden w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 text-white font-extrabold text-sm shadow-[0_10px_28px_rgba(79,70,229,0.35)] hover:shadow-[0_14px_34px_rgba(20,184,166,0.45)] hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? 'Sending...' : 'Send Message →'}
                    </button>
                  </form>

                  {error && !Array.isArray(error?.errors) && (
                    <div className="mt-4 text-sm text-red-600">
                      {error?.message || 'An error occurred while sending your message.'}
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6"
            >
              <TiltCard intensity={5} className="rounded-3xl">
                <div className="glass-card rounded-3xl p-7">
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">
                    Other Ways to Reach Us
                  </h2>

                  <div className="space-y-6">
                    <div className="flex items-start group">
                      <div className="depth-3d-md w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-teal-400 flex items-center justify-center mr-4 shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                        <PhoneIcon className="h-5 w-5 animate-truck-bounce" />
                      </div>
                      <div className="depth-3d-sm">
                        <h3 className="font-bold text-gray-900 dark:text-white">Phone</h3>
                        <p className="text-gray-600 dark:text-gray-300 font-medium">
                          +91 93896 44165
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Mon-Sat 9AM-7PM IST
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start group">
                      <div className="depth-3d-md w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-teal-400 flex items-center justify-center mr-4 shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
                        <EnvelopeIcon className="h-5 w-5 animate-pulse" />
                      </div>
                      <div className="depth-3d-sm">
                        <h3 className="font-bold text-gray-900 dark:text-white">Email</h3>
                        <p className="text-gray-600 dark:text-gray-300 font-medium">
                          hr@vuronixtechnology.com
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          We respond within 24 hours
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard intensity={6} className="rounded-3xl">
                <div className="glass-card rounded-3xl p-7">
                  <div className="flex items-center mb-3">
                    <CalendarDaysIcon className="h-6 w-6 text-indigo-600 dark:text-teal-400 mr-3" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Schedule a Free Consultation
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-5">
                    Book a 30-minute discovery call to discuss your project requirements and explore how we can help.
                  </p>
                  <a
                    href="https://wa.me/919389644165?text=Hi%20Vuronix,%20I%20would%20like%20to%20schedule%20a%20free%2030-minute%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen relative overflow-hidden w-full block text-center py-3 px-4 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 text-white font-extrabold text-sm hover:scale-[1.02] transition-transform"
                  >
                    Schedule Call on WhatsApp
                  </a>
                </div>
              </TiltCard>

              <TiltCard intensity={5} className="rounded-3xl">
                <div className="glass-card rounded-3xl p-7 bg-gradient-to-r from-indigo-50/80 to-teal-50/80 dark:from-indigo-950/40 dark:to-teal-950/30">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                    What to Expect
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• Initial response within 24 hours</li>
                    <li>• Detailed project proposal within 2-4 business days</li>
                    <li>• Free consultation call to align scope &amp; deliverables</li>
                    <li>• Transparent timeline and ROI-focused roadmap</li>
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
