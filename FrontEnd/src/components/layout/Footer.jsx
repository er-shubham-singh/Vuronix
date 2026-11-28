import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

const services = [
  { name: 'Website Development', href: '/services/web-development' },
  { name: 'Mobile App Development', href: '/services/app-development' },
  { name: 'AI & Chatbots', href: '/services/ai-integration' },
  { name: 'Marketplace Growth', href: '/services/marketplace-growth' },
  { name: 'Brand Identity', href: '/services/brand-identity' }
];

const company = [
  { name: 'About Us', href: '/about' },
  { name: 'Our Team', href: '/our-team' },
  { name: 'We Worked', href: '/we-worked' },
  { name: 'Courses', href: '/courses' },
  { name: 'Blog', href: '/blog' }
];

const resources = [
  { name: 'Documentation', href: '#' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Support', href: '/contact' },
  { name: 'Privacy Policy', href: '#' }
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white border-t border-slate-800/80">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-28 bg-gradient-to-r from-indigo-600/20 via-blue-600/15 to-teal-500/20 blur-3xl" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              {resources.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Contact & Social
            </h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <PhoneIcon className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-400">+91 93896 44165</span>
              </div>
              <div className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-400">hr@vuronixtechnology.com</span>
              </div>
              {/* <div className="flex items-start">
                <MapPinIcon className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <span className="text-gray-400">123 Innovation Ave<br />San Francisco, CA 94105</span>
              </div> */}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center gap-3 text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-blue-400 to-teal-400 bg-clip-text text-transparent"
              >
                <img
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40"
                  src="/assets/VuronixLogo.jpeg"
                  alt="Vuronix logo"
                />
                <p>Vuronix Services</p>
              </Link>
            </div>
            <div className="mt-4 md:mt-0 text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2025 Vuronix Services. All rights reserved.
              </p>

            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}