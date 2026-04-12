import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Mail, Phone, MapPin, Linkedin, Download, Menu, X, Briefcase, GraduationCap, Eye, Calendar, Workflow, CheckCircle, Palette, Languages, Send, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

const iconMap = {
  eye: Eye,
  calendar: Calendar,
  workflow: Workflow,
  check: CheckCircle,
  palette: Palette,
  languages: Languages
};

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1e3a8a] shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Lora, serif' }}>
            {portfolioData.personal.name.split(' ')[0]}
          </h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase() 
                    ? 'text-[#14b8a6] border-b-2 border-[#14b8a6] pb-1' 
                    : 'text-white/80 hover:text-[#14b8a6]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-[#1e3a8a] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-left text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase() ? 'text-[#14b8a6]' : 'text-white/80'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Hero Section - New Layout */}
      <section id="home" className="pt-32 pb-20 px-6 bg-gradient-to-br from-[#1e3a8a] to-[#2563eb]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block mb-4">
                <Badge className="bg-[#14b8a6] text-white px-4 py-2 text-sm">
                  Available for Opportunities
                </Badge>
              </div>
              <h1
                className="text-5xl md:text-6xl font-bold mb-6 text-white leading-tight"
                style={{ fontFamily: 'Lora, serif' }}
              >
                {portfolioData.personal.name}
              </h1>
              <p className="text-2xl text-[#14b8a6] mb-6 font-semibold">
                {portfolioData.personal.title}
              </p>
              <p className="text-lg text-white/90 mb-10 leading-relaxed">
                {portfolioData.personal.tagline}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => scrollToSection('contact')}
                  className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-8 py-6 text-base transition-all hover:shadow-xl"
                >
                  <Send className="mr-2" size={18} />
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#1e3a8a] px-8 py-6 text-base transition-all"
                >
                  <Download className="mr-2" size={18} />
                  Download CV
                </Button>
              </div>
            </div>
            
            {/* Right side - Contact Quick Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-6">Quick Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white/90">
                  <div className="bg-[#14b8a6] p-2 rounded-lg">
                    <MapPin size={20} />
                  </div>
                  <span>{portfolioData.personal.location}</span>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <div className="bg-[#14b8a6] p-2 rounded-lg">
                    <Mail size={20} />
                  </div>
                  <a href={`mailto:${portfolioData.personal.email}`} className="hover:text-[#14b8a6] transition-colors">
                    {portfolioData.personal.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <div className="bg-[#14b8a6] p-2 rounded-lg">
                    <Phone size={20} />
                  </div>
                  <a href={`tel:${portfolioData.personal.phone}`} className="hover:text-[#14b8a6] transition-colors">
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - New Layout */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#1e3a8a]"
              style={{ fontFamily: 'Lora, serif' }}
            >
              About Me
            </h2>
            <div className="w-24 h-1 bg-[#14b8a6] mx-auto rounded"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-12 text-center">
              {portfolioData.personal.bio}
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Cross-Cultural Expertise', desc: 'Japan-Philippines collaboration experience' },
                { title: 'Detail-Oriented', desc: 'Meticulous in all deliverables and processes' },
                { title: 'Remote Ready', desc: 'Proven track record in remote collaboration' }
              ].map((item, index) => (
                <Card key={index} className="border-2 border-[#14b8a6]/20 hover:border-[#14b8a6] hover:shadow-lg transition-all">
                  <CardContent className="pt-6 text-center">
                    <h3 className="font-semibold text-lg text-[#1e3a8a] mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - New Layout (Icon-based grid) */}
      <section id="skills" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#1e3a8a]"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-[#14b8a6] mx-auto rounded"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.skills.map((skill, index) => {
              const IconComponent = iconMap[skill.icon] || Eye;
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-2xl transition-all hover:translate-y-[-8px] bg-white group"
                >
                  <CardContent className="pt-8 pb-6 text-center">
                    <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h3 className="font-semibold text-xl text-[#1e3a8a] mb-3">{skill.name}</h3>
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[120px]">
                        <div
                          className="bg-gradient-to-r from-[#14b8a6] to-[#0d9488] h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-[#14b8a6]">{skill.level}%</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section - Card Layout */}
      <section id="experience" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#1e3a8a]"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Work Experience
            </h2>
            <div className="w-24 h-1 bg-[#14b8a6] mx-auto rounded"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {portfolioData.experience.map((exp, index) => (
              <Card
                key={exp.id}
                className="border-none shadow-lg hover:shadow-2xl transition-all group bg-gradient-to-br from-white to-gray-50"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] p-3 rounded-xl group-hover:scale-110 transition-transform">
                      <Briefcase className="text-white" size={24} />
                    </div>
                    <Badge className="bg-[#14b8a6] text-white">{exp.type}</Badge>
                  </div>
                  <CardTitle className="text-2xl text-[#1e3a8a] mb-2">{exp.title}</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-semibold text-[#14b8a6]">{exp.company}</span>
                  </CardDescription>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {exp.startDate} - {exp.endDate}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <ArrowRight className="text-[#14b8a6] mt-1 flex-shrink-0" size={16} />
                        <span className="text-sm">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#1e3a8a]"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Education
            </h2>
            <div className="w-24 h-1 bg-[#14b8a6] mx-auto rounded"></div>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {portfolioData.education.map((edu, index) => (
              <Card
                key={index}
                className="border-none shadow-xl bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] text-white"
              >
                <CardHeader>
                  <div className="flex items-start gap-6">
                    <div className="bg-[#14b8a6] p-4 rounded-xl">
                      <GraduationCap size={32} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl mb-3">{edu.degree}</CardTitle>
                      <CardDescription className="text-xl text-[#14b8a6] font-semibold">
                        {edu.school}
                      </CardDescription>
                      <p className="text-white/90 mt-4">{edu.description}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#1e3a8a]"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Let's Connect
            </h2>
            <div className="w-24 h-1 bg-[#14b8a6] mx-auto rounded mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              I'm currently open to new opportunities in content coordination, graphic design, and localization. 
              Let's create something amazing together!
            </p>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <Card className="border-2 border-[#14b8a6] hover:shadow-xl transition-all group">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-base mb-2 text-[#1e3a8a]">Email</h3>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-sm text-gray-600 hover:text-[#14b8a6] transition-colors break-all"
                >
                  {portfolioData.personal.email}
                </a>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-[#14b8a6] hover:shadow-xl transition-all group">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-base mb-2 text-[#1e3a8a]">Phone</h3>
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-sm text-gray-600 hover:text-[#14b8a6] transition-colors"
                >
                  {portfolioData.personal.phone}
                </a>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-[#14b8a6] hover:shadow-xl transition-all group">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-base mb-2 text-[#1e3a8a]">Location</h3>
                <p className="text-sm text-gray-600">{portfolioData.personal.location}</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center">
            <Button
              className="bg-gradient-to-r from-[#1e3a8a] to-[#2563eb] hover:from-[#14b8a6] hover:to-[#0d9488] text-white px-12 py-6 text-lg transition-all hover:shadow-xl hover:scale-105"
              onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
            >
              <Send className="mr-2" size={20} />
              Send Me a Message
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#1e3a8a] to-[#2563eb] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Lora, serif' }}>
                {portfolioData.personal.name}
              </h3>
              <p className="text-white/80">{portfolioData.personal.title}</p>
            </div>
            <div className="flex gap-6">
              <a
                href={portfolioData.socialLinks.linkedin}
                className="bg-white/10 p-3 rounded-lg hover:bg-[#14b8a6] transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`mailto:${portfolioData.socialLinks.email}`}
                className="bg-white/10 p-3 rounded-lg hover:bg-[#14b8a6] transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
          <Separator className="my-8 bg-white/20" />
          <p className="text-center text-white/70 text-sm">
            © {new Date().getFullYear()} {portfolioData.personal.name}. Crafted with passion and precision.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
