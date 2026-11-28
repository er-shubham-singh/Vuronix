import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';

export default function Layout({
  children,
  title = 'Vuronix - Professional Services',
  description = ''
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-[#090D1A] transition-colors pb-16 lg:pb-0">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Vuronix Technology",
            // replace with your real production URL
            "url": "https://vuronix.example",
            "description": description,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "123 Innovation Ave",
              "addressLocality": "San Francisco",
              "addressRegion": "CA",
              "postalCode": "94105"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-93896-44165",
              "contactType": "customer service"
            }
          })}
        </script>
      </Helmet>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
