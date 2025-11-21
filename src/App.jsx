import React, { useState, useEffect } from 'react';
import { Send, Phone, Mail, MapPin, ArrowRight, CheckCircle, Award, Home, BookOpen, Users, Key } from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navigation bar transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Color Palette Data for reference
  const colors = {
    cream: '#F9F7F2',
    deepGreen: '#1B2E25',
    gold: '#C5A059',
    textDark: '#2C2C2C',
    textLight: '#5A5A5A'
  };

  const phases = [
    {
      id: 1,
      title: "Phase I: The Foundation",
      subtitle: "Strategy & Insight",
      icon: <BookOpen size={32} />,
      content: [
        {
          header: "Defining Success",
          points: [
            "Clarifying your motivation and legacy goals.",
            "Establishing your ideal timeline for transition.",
            "Identifying the destination for your next chapter.",
            "Prioritizing what matters most to you and your family."
          ]
        },
        {
          header: "Market Intelligence",
          points: [
            "Analyzing Macro vs. Micro market dynamics.",
            "Understanding the balance of Supply and Demand.",
            "Forecasting: Where is the market heading?",
            "Comprehensive analysis of active, pending, and sold estates."
          ]
        },
        {
          header: "The Strategic Plan",
          points: [
            "Highlighting architectural features and benefits.",
            "Determining your home's key differentiators.",
            "Establishing the target market and buyer profile.",
            "Crafting a bespoke buyer attraction strategy."
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Phase II: The Curation",
      subtitle: "Preparation & Listing",
      icon: <Home size={32} />,
      content: [
        {
          header: "Listing Refinement",
          points: [
            "Execution of comprehensive documentation.",
            "Consultation on property enhancements.",
            "Implementation of our signature staging strategy.",
            "Professional architectural photography and media."
          ]
        },
        {
          header: "Preparing for Debut",
          points: [
            "Creation of premium launch materials.",
            "Traditional print and publication advertising.",
            "A curated digital presence plan.",
            "Strategic social media positioning."
          ]
        },
        {
          header: "Community Outreach",
          points: [
            "The 'Real Advantage' network leverage.",
            "Exclusive open house strategy.",
            "Direct mail campaigns to select neighborhoods.",
            "Community engagement approach."
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Phase III: The Negotiation",
      subtitle: "Marketing & Offers",
      icon: <Users size={32} />,
      content: [
        {
          header: "The Grand Introduction",
          points: [
            "Launching the bespoke marketing plan.",
            "Identifying and vetting potential buyers.",
            "Private showings and property tours.",
            "Monitoring interest and gathering detailed feedback."
          ]
        },
        {
          header: "Stewardship & Updates",
          points: [
            "Weekly executive reports and strategy updates.",
            "Adapting proactively to marketplace shifts."
          ]
        },
        {
          header: "The Art of Agreement",
          points: [
            "Collection of written offers.",
            "Deep analysis of offer terms and qualifications.",
            "Strategic response and counter-offer guidance.",
            "Negotiating to optimize price and terms.",
            "Managing multiple-offer scenarios with precision."
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Phase IV: The Culmination",
      subtitle: "Closing & Transition",
      icon: <Key size={32} />,
      content: [
        {
          header: "The Closing Process",
          points: [
            "Execution of final contracts.",
            "Completion of all required disclosures.",
            "Management of contingency periods.",
            "Fulfillment of all fiduciary duties."
          ]
        },
        {
          header: "The Transition",
          points: [
            "Assistance with transitioning from the property.",
            "Review of final documentation.",
            "Guidance through the final 10 days.",
            "Closing day celebration."
          ]
        },
        {
          header: "An Enduring Partnership",
          points: [
            "Continued follow-up and relationship building.",
            "Resources for second homes and investments.",
            "A referral-based practice built on trust.",
            "Our 'Raving Fan' client appreciation process."
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen font-serif text-gray-900 bg-[#F9F7F2]">
      {/* Injecting Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
          
          .font-heading { font-family: 'Playfair Display', serif; }
          .font-body { font-family: 'Lora', serif; }
          
          .gold-text { color: #C5A059; }
          .bg-deep-green { background-color: #1B2E25; }
          .border-gold { border-color: #C5A059; }
          
          /* Smooth scroll behavior */
          html { scroll-behavior: smooth; }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#1B2E25] shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-[#C5A059] flex items-center justify-center text-[#1B2E25] font-heading font-bold text-2xl rounded-sm">
              B
            </div>
            <div className={`font-heading tracking-widest uppercase text-lg ${scrolled ? 'text-[#F9F7F2]' : 'text-[#1B2E25]'}`}>
              Braden Braccio
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            {['Strategy', 'Preparation', 'Negotiation', 'Closing'].map((item, idx) => (
              <a 
                key={item} 
                href={`#phase-${idx + 1}`}
                className={`font-body text-sm tracking-wider uppercase hover:text-[#C5A059] transition-colors ${scrolled ? 'text-[#F9F7F2]' : 'text-[#1B2E25]'}`}
              >
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="bg-[#C5A059] text-[#1B2E25] px-6 py-2 font-body font-semibold text-sm uppercase tracking-wider hover:bg-white transition-colors duration-300">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#1B2E25]">
           {/* Decorative Pattern Overlay */}
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#C5A059 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto border-y-2 border-[#C5A059] py-16 bg-[#1B2E25]/80 backdrop-blur-sm">
          <h2 className="text-[#C5A059] font-body uppercase tracking-[0.3em] text-sm mb-4">Exclusive Seller's Compendium</h2>
          <h1 className="font-heading text-5xl md:text-7xl text-[#F9F7F2] mb-6 leading-tight">
            The Art of <br/>
            <span className="italic text-[#C5A059]">Selling Your Home</span>
          </h1>
          <p className="font-body text-[#F9F7F2]/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            A comprehensive guide to navigating the real estate market with discipline, integrity, and sophistication.
          </p>
          <div className="flex justify-center">
             <a href="#introduction" className="group flex items-center space-x-2 text-[#C5A059] border border-[#C5A059] px-8 py-3 hover:bg-[#C5A059] hover:text-[#1B2E25] transition-all duration-300">
               <span className="uppercase tracking-widest text-sm font-semibold">Begin the Journey</span>
               <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
             </a>
          </div>
        </div>
      </header>

      {/* Introduction Letter */}
      <section id="introduction" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <Award className="w-12 h-12 text-[#C5A059] mx-auto mb-6" />
          <h2 className="font-heading text-4xl text-[#1B2E25] mb-8">A Standard of Excellence</h2>
          <div className="w-24 h-1 bg-[#C5A059] mx-auto mb-10"></div>
          <p className="font-body text-lg text-gray-600 leading-loose mb-8 text-justify md:text-center">
            Selling a home is more than a transaction; it is the closing of one chapter and the beginning of another. It requires a steady hand, deep market wisdom, and an unwavering commitment to your best interests. 
          </p>
          <p className="font-body text-lg text-gray-600 leading-loose mb-12 text-justify md:text-center">
            As a US Veteran, I bring discipline and integrity to every interaction. My philosophy is simple: provide a white-glove experience that respects your time, honors your investment, and secures your legacy. This guide outlines our shared path to success.
          </p>
          <div className="font-heading text-2xl text-[#1B2E25] italic">Braden Braccio</div>
          <div className="font-body text-sm text-[#C5A059] uppercase tracking-widest mt-2">Your Castle Real Estate</div>
        </div>
      </section>

      {/* Phases Section */}
      <div className="bg-[#F9F7F2]">
        {phases.map((phase, index) => (
          <section key={phase.id} id={`phase-${phase.id}`} className={`py-20 px-6 border-t border-[#C5A059]/20 ${index % 2 === 1 ? 'bg-white' : ''}`}>
            <div className="container mx-auto max-w-6xl">
              <div className="flex flex-col md:flex-row gap-12 items-start">
                
                {/* Phase Header Column */}
                <div className="md:w-1/3 sticky top-32">
                  <div className="flex items-center gap-4 mb-4 text-[#C5A059]">
                    {phase.icon}
                    <span className="font-body uppercase tracking-widest text-sm font-bold">Step 0{phase.id}</span>
                  </div>
                  <h2 className="font-heading text-4xl md:text-5xl text-[#1B2E25] mb-4 leading-tight">
                    {phase.title.split(':')[1]}
                  </h2>
                  <p className="font-body text-xl text-gray-500 italic mb-8">
                    {phase.subtitle}
                  </p>
                  <div className="hidden md:block w-12 h-1 bg-[#1B2E25]"></div>
                </div>

                {/* Phase Content Column */}
                <div className="md:w-2/3 space-y-12">
                  {phase.content.map((block, idx) => (
                    <div key={idx} className="bg-[#F9F7F2] p-8 md:p-10 border border-[#C5A059]/30 shadow-sm hover:shadow-md transition-shadow duration-300" style={{ backgroundColor: index % 2 === 1 ? '#F9F7F2' : '#FFFFFF' }}>
                      <h3 className="font-heading text-2xl text-[#1B2E25] mb-6 border-b border-[#C5A059]/30 pb-4 inline-block">
                        {block.header}
                      </h3>
                      <ul className="space-y-4">
                        {block.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-4 group">
                            <span className="mt-1.5 w-2 h-2 bg-[#C5A059] rotate-45 group-hover:bg-[#1B2E25] transition-colors"></span>
                            <span className="font-body text-gray-700 text-lg leading-relaxed">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Agent Profile Section */}
      <section className="py-24 bg-[#1B2E25] text-[#F9F7F2]">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* Image Placeholder / Initials */}
            <div className="w-full md:w-1/3">
              <div className="aspect-[3/4] bg-[#F9F7F2] p-2 relative">
                <div className="w-full h-full border border-[#1B2E25] bg-[#2A3F35] flex flex-col items-center justify-center text-center p-8">
                   <div className="text-[#C5A059] font-heading text-8xl mb-4">B</div>
                   <p className="text-[#F9F7F2]/60 font-body uppercase tracking-widest text-sm">Braden Braccio</p>
                   <p className="text-[#C5A059] font-body text-xs mt-2">US Veteran</p>
                </div>
                {/* Decorative corner accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#C5A059] -mt-1 -ml-1"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C5A059] -mb-1 -mr-1"></div>
              </div>
            </div>

            <div className="w-full md:w-2/3 text-center md:text-left">
              <h2 className="font-heading text-4xl md:text-5xl mb-6">Meet Your Agent</h2>
              <div className="w-24 h-1 bg-[#C5A059] mb-8 mx-auto md:mx-0"></div>
              <p className="font-body text-lg text-[#F9F7F2]/80 leading-loose mb-8">
                Braden Braccio is a dedicated Real Estate Agent with Your Castle Real Estate, specializing in premier properties within the Denver area. As a US Veteran, Braden brings a rare combination of discipline, integrity, and a client-first approach to every transaction.
              </p>
              <p className="font-body text-lg text-[#F9F7F2]/80 leading-loose mb-8">
                With a passion for building lifelong relationships and deep market expertise, he provides tailored strategies and seamless guidance to help clients achieve their real estate goals with confidence and grace.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 border-t border-[#F9F7F2]/10 pt-8">
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <CheckCircle className="text-[#C5A059]" />
                  <span className="font-body">US Veteran: Discipline & Integrity</span>
                </div>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <CheckCircle className="text-[#C5A059]" />
                  <span className="font-body">Denver Market Specialist</span>
                </div>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <CheckCircle className="text-[#C5A059]" />
                  <span className="font-body">Client-First Fiduciary</span>
                </div>
                <div className="flex items-center gap-4 justify-center md:justify-start">
                  <CheckCircle className="text-[#C5A059]" />
                  <span className="font-body">Innovative Marketing</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact / Footer Section */}
      <footer id="contact" className="bg-[#F9F7F2] pt-20 pb-10 px-6 border-t-8 border-[#C5A059]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-4xl text-[#1B2E25] mb-4">Let Us Begin</h2>
          <p className="font-body text-gray-600 mb-12">Ready to discuss the future of your estate?</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <a href="mailto:bradenbraccio@yourcastle.com" className="flex flex-col items-center p-6 bg-white shadow-sm hover:shadow-md transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-[#1B2E25] rounded-full flex items-center justify-center text-[#C5A059] mb-4 group-hover:bg-[#C5A059] group-hover:text-[#1B2E25] transition-colors">
                <Mail size={20} />
              </div>
              <h3 className="font-heading text-xl mb-2">Email</h3>
              <p className="font-body text-sm text-gray-500 break-all">bradenbraccio@yourcastle.com</p>
            </a>

            <a href="tel:720-885-1613" className="flex flex-col items-center p-6 bg-white shadow-sm hover:shadow-md transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-[#1B2E25] rounded-full flex items-center justify-center text-[#C5A059] mb-4 group-hover:bg-[#C5A059] group-hover:text-[#1B2E25] transition-colors">
                <Phone size={20} />
              </div>
              <h3 className="font-heading text-xl mb-2">Phone</h3>
              <p className="font-body text-sm text-gray-500">720-885-1613</p>
            </a>

            <div className="flex flex-col items-center p-6 bg-white shadow-sm hover:shadow-md transition-all border border-gray-100 group">
              <div className="w-12 h-12 bg-[#1B2E25] rounded-full flex items-center justify-center text-[#C5A059] mb-4 group-hover:bg-[#C5A059] group-hover:text-[#1B2E25] transition-colors">
                <MapPin size={20} />
              </div>
              <h3 className="font-heading text-xl mb-2">Office</h3>
              <p className="font-body text-sm text-gray-500">Your Castle Real Estate</p>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-10 flex flex-col items-center">
            <div className="text-[#1B2E25] font-heading font-bold text-3xl mb-2">B</div>
            <p className="font-body text-xs text-gray-500 uppercase tracking-widest mb-4">@YourAgentBraden</p>
            <p className="font-body text-xs text-gray-400">Lic #: FA.100107526</p>
            <p className="font-body text-xs text-gray-400 mt-8">
              &copy; {new Date().getFullYear()} Braden Braccio. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;