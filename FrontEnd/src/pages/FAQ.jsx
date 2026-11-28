import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { Search } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import TiltCard from '../components/ui/TiltCard';
import CtaBanner from '../components/ui/CtaBanner';

const faqData = [
  {
    category: 'General',
    questions: [
      {
        question: 'What services does Vuronix Technology offer?',
        answer:
          'We offer comprehensive digital solutions including website and mobile app development, AI integrations and conversational chatbots, brand identity kits, marketplace growth (Amazon, Flipkart, Meesho), product visuals, e-commerce operations, and screen/paper campaigns.'
      },
      {
        question: 'Do you work with businesses of all sizes?',
        answer:
          'Yes! We work with everyone from startups and D2C sellers to Fortune 500 enterprises. Our flexible approach allows us to provide measurable value to businesses at any stage of growth.'
      },
      {
        question: 'Where is Vuronix Technology located?',
        answer:
          'We are a remote-first creative and engineering partner with hubs in India serving clients globally across time zones.'
      },
      {
        question: 'What industries do you specialize in?',
        answer:
          'We have experience across E-commerce, D2C Retail, FinTech, Healthcare, Hospitality, SaaS, Education, and Food & Beverage.'
      }
    ]
  },
  {
    category: 'Project Process',
    questions: [
      {
        question: 'How do you approach new projects?',
        answer:
          'We follow a proven process: Discovery (understanding your goals), Architecture & Design (crafting brand-aligned UX/UI), Engineering & Execution (clean code, AI, or marketplace launch), and Ongoing Growth & Support.'
      },
      {
        question: 'How long does a typical project take?',
        answer:
          'Project timelines vary based on scope. Brand kits and product visuals take 1-2 weeks, custom websites 2-6 weeks, and full mobile or AI enterprise solutions 4-8 weeks.'
      },
      {
        question: 'Can you work with our existing team?',
        answer:
          'Absolutely! We collaborate seamlessly with in-house teams, founders, and warehouse/operations leads using shared dashboards and workflows.'
      },
      {
        question: 'Do you provide dedicated project management?',
        answer:
          'Yes, every engagement includes a single point of contact who tracks milestones, SLAs, and transparent weekly reporting.'
      }
    ]
  },
  {
    category: 'Technical & Growth',
    questions: [
      {
        question: 'What technologies do you use?',
        answer:
          'We use modern stacks including React, Next.js, TypeScript, Node.js, React Native, Python, FastAPI, LangChain, Gemini/OpenAI APIs, and marketplace tools like Seller Central, Helium 10, and Shiprocket.'
      },
      {
        question: 'Do you build custom solutions or use templates?',
        answer:
          'We build custom solutions tailored to your business requirements, with clean documented codebases and zero vendor lock-in.'
      },
      {
        question: 'Can you manage our Amazon, Flipkart & Meesho accounts?',
        answer:
          'Yes! We handle catalog creation, A+ listings, daily order processing, courier dispatch SLAs, inventory sync, and Amazon Safe-T / Flipkart SPF claim recoveries.'
      }
    ]
  },
  {
    category: 'Getting Started',
    questions: [
      {
        question: 'How do I get started with a project?',
        answer:
          'Simply reach out through our contact form, email hr@vuronixtechnology.com, or call +91 93896 44165. We will schedule a free discovery call and send a tailored proposal.'
      },
      {
        question: 'Do you sign NDAs?',
        answer:
          'Yes, confidentiality is a priority and we gladly sign NDAs before reviewing your proprietary data or product roadmaps.'
      }
    ]
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState(['General-0']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...faqData.map((c) => c.category)];

  const filteredFaq = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqData
      .filter((cat) => selectedCategory === 'All' || cat.category === selectedCategory)
      .map((cat) => ({
        ...cat,
        questions: cat.questions.filter(
          (item) =>
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q)
        )
      }))
      .filter((cat) => cat.questions.length > 0);
  }, [selectedCategory, searchQuery]);

  const toggleItem = (itemId) => {
    setOpenItems((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  return (
    <div className="bg-white dark:bg-[#090D1A] transition-colors">
      <PageHero
        badge="Answers & Clarity"
        title="Frequently Asked"
        highlight="Questions"
        description="Find answers to common questions about our services, workflows, marketplace operations, and how we help scale your brand."
      />

      {/* Category Filter + Search */}
      <section className="py-5 sm:py-7 bg-[#EEF2FF] dark:bg-[#111936] border-t-2 border-indigo-300/80 dark:border-indigo-500/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-500 text-white shadow-sm'
                    : 'glass-card text-gray-700 dark:text-gray-200 hover:border-indigo-400/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-indigo-500 absolute left-3.5 top-2.5 sm:top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQs"
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-full glass-card text-xs text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-10 sm:py-16 bg-white dark:bg-[#070B14] border-t-2 border-teal-300/80 dark:border-teal-500/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-7 sm:space-y-10">
            {filteredFaq.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: categoryIndex * 0.06 }}
              >
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white mb-5">
                  {category.category}
                </h2>

                <div className="space-y-3.5">
                  {category.questions.map((faq, questionIndex) => {
                    const itemId = `${category.category}-${questionIndex}`;
                    const isOpen = openItems.includes(itemId);

                    return (
                      <div
                        key={itemId}
                        className={`glass-card rounded-2xl overflow-hidden transition-all ${
                          isOpen ? 'border-indigo-400/60 dark:border-indigo-500/40' : ''
                        }`}
                      >
                        <button
                          onClick={() => toggleItem(itemId)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none hover:bg-indigo-50/40 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                        >
                          <span className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white pr-4">
                            {faq.question}
                          </span>
                          <ChevronDownIcon
                            className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${
                              isOpen
                                ? 'rotate-180 text-indigo-600 dark:text-teal-400'
                                : 'rotate-0 text-gray-500 dark:text-gray-400'
                            }`}
                          />
                        </button>

                        <motion.div
                          initial={false}
                          animate={{
                            height: isOpen ? 'auto' : 0,
                            opacity: isOpen ? 1 : 0
                          }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-1 border-t border-gray-200/50 dark:border-white/5">
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}

            {filteredFaq.length === 0 && (
              <div className="text-center py-12 glass-card rounded-3xl">
                <p className="text-gray-500 dark:text-gray-400 mb-3">
                  No questions matched your search.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold"
                >
                  Show All Questions
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#E6FBF7] dark:bg-[#0D212B] border-t-2 border-cyan-300/80 dark:border-cyan-400/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { title: 'Email Us', main: 'hr@vuronixtechnology.com', sub: 'Response within 24 hours' },
              { title: 'Call Us', main: '+91 93896 44165', sub: 'Mon-Sat 9AM-7PM IST' },
              { title: 'Schedule a Call', main: 'Free 30-min consultation', sub: 'Available worldwide' }
            ].map((item) => (
              <TiltCard key={item.title} intensity={7} className="rounded-3xl">
                <div className="glass-card p-6 rounded-3xl">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-semibold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                    {item.main}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.sub}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Still Have Questions?"
        description="Reach out directly for personalized answers, technical scoping, or a custom proposal."
        primaryLabel="Contact Our Team"
        primaryTo="/contact"
        secondaryLabel="View All Services"
        secondaryTo="/services"
      />
    </div>
  );
}
