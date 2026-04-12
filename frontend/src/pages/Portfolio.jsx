import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Mail, Phone, MapPin, Linkedin, Download, Menu, X, Briefcase, GraduationCap, Award, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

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
    <div className="min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Lora, serif', color: '#2C3333' }}>
            {portfolioData.personal.name.split(' ')[0]}
          </h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-colors hover:text-[#7A9B76] ${
                  activeSection === item.toLowerCase() ? 'text-[#7A9B76]' : 'text-[#6B6B6B]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#2C3333]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-left text-sm font-medium transition-colors hover:text-[#7A9B76] ${
                  activeSection === item.toLowerCase() ? 'text-[#7A9B76]' : 'text-[#6B6B6B]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-6"
        style={{
          background: 'linear-gradient(135deg, #8BA888 0%, #FAF8F5 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-[#2C3333] leading-tight"
              style={{ fontFamily: 'Lora, serif' }}
            >
              {portfolioData.personal.name}
            </h1>
            <p className="text-xl md:text-2xl text-[#6B6B6B] mb-8">
              {portfolioData.personal.title}
            </p>
            <p className="text-lg text-[#3A3A3A] mb-10 leading-relaxed max-w-2xl">
              {portfolioData.personal.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#7A9B76] hover:bg-[#6B8A67] text-white px-8 py-6 text-base transition-all hover:shadow-lg hover:translate-y-[-2px]"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#7A9B76] text-[#7A9B76] hover:bg-[#7A9B76] hover:text-white px-8 py-6 text-base transition-all"
              >
                <Download className="mr-2" size={18} />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-[#2C3333]"
            style={{ fontFamily: 'Lora, serif' }}
          >
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg text-[#3A3A3A] leading-relaxed mb-6">
                {portfolioData.personal.bio}
              </p>
              <div className="flex flex-col gap-3 mt-8">
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <MapPin size={20} className="text-[#7A9B76]" />
                  <span>{portfolioData.personal.location}</span>
                </div>
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <Mail size={20} className="text-[#7A9B76]" />
                  <span>{portfolioData.personal.email}</span>
                </div>
                <div className="flex items-center gap-3 text-[#6B6B6B]">
                  <Phone size={20} className="text-[#7A9B76]" />
                  <span>{portfolioData.personal.phone}</span>
                </div>
              </div>
            </div>
            <div className="bg-[#FAF8F5] rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-6 text-[#2C3333]" style={{ fontFamily: 'Lora, serif' }}>
                What I Bring
              </h3>
              <ul className="space-y-4">
                {[
                  'Cross-cultural communication expertise (Japan-Philippines)',
                  'Meticulous attention to detail in all deliverables',
                  'Strong coordination and project support skills',
                  'Bilingual capabilities (English + beginner Japanese)',
                  'Proven track record in remote collaboration'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <ChevronRight className="text-[#7A9B76] mt-1 flex-shrink-0" size={20} />
                    <span className="text-[#3A3A3A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-[#2C3333]"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Skills & Expertise
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.skills.map((skill, index) => (
              <Card
                key={index}
                className="border-none shadow-md hover:shadow-xl transition-all hover:translate-y-[-4px] bg-white"
              >
                <CardHeader>
                  <CardTitle className="text-xl text-[#2C3333]">{skill.name}</CardTitle>
                  <Badge className="w-fit mt-2 bg-[#E8C4A0] text-[#2C3333] hover:bg-[#D4A59A]">
                    {skill.category}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-[#7A9B76] h-2.5 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-[#6B6B6B] mt-2">{skill.level}% Proficiency</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-[#2C3333]"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Work Experience
          </h2>
          <div className="space-y-8">
            {portfolioData.experience.map((exp, index) => (
              <Card
                key={exp.id}
                className="border-l-4 border-l-[#7A9B76] shadow-md hover:shadow-xl transition-all"
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <CardTitle className="text-2xl text-[#2C3333] mb-2">{exp.title}</CardTitle>
                      <CardDescription className="text-lg">
                        <span className="font-semibold text-[#7A9B76]">{exp.company}</span>
                        <span className="text-[#6B6B6B]"> • {exp.location}</span>
                      </CardDescription>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className="bg-[#8BA888] text-white">{exp.type}</Badge>
                      <span className="text-sm text-[#6B6B6B]">
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Briefcase className="text-[#7A9B76] mt-1 flex-shrink-0" size={18} />
                        <span className="text-[#3A3A3A]">{resp}</span>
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
      <section id="education" className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-[#2C3333]"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Education
          </h2>
          <div className="grid gap-6">
            {portfolioData.education.map((edu, index) => (
              <Card
                key={index}
                className="border-none shadow-md hover:shadow-xl transition-all bg-white"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#8BA888] p-3 rounded-lg">
                      <GraduationCap className="text-white" size={28} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-[#2C3333] mb-2">{edu.degree}</CardTitle>
                      <CardDescription className="text-lg text-[#7A9B76] font-semibold">
                        {edu.school}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-[#3A3A3A]">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6 text-[#2C3333]"
            style={{ fontFamily: 'Lora, serif' }}
          >
            Let's Work Together
          </h2>
          <p className="text-lg text-[#6B6B6B] mb-12 max-w-2xl mx-auto">
            I'm currently open to new opportunities in content coordination, localization, and graphic design. 
            Feel free to reach out!
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <Card className="border-2 border-[#7A9B76] hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <Mail className="text-[#7A9B76] mx-auto mb-4" size={32} />
                <h3 className="font-semibold text-lg mb-2 text-[#2C3333]">Email</h3>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-[#6B6B6B] hover:text-[#7A9B76] transition-colors"
                >
                  {portfolioData.personal.email}
                </a>
              </CardContent>
            </Card>
            <Card className="border-2 border-[#7A9B76] hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <Phone className="text-[#7A9B76] mx-auto mb-4" size={32} />
                <h3 className="font-semibold text-lg mb-2 text-[#2C3333]">Phone</h3>
                <a
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-[#6B6B6B] hover:text-[#7A9B76] transition-colors"
                >
                  {portfolioData.personal.phone}
                </a>
              </CardContent>
            </Card>
          </div>
          <Button
            className="bg-[#7A9B76] hover:bg-[#6B8A67] text-white px-10 py-6 text-lg transition-all hover:shadow-lg hover:translate-y-[-2px]"
            onClick={() => window.location.href = `mailto:${portfolioData.personal.email}`}
          >
            Send Message
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C3333] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Lora, serif' }}>
                {portfolioData.personal.name}
              </h3>
              <p className="text-gray-400">{portfolioData.personal.title}</p>
            </div>
            <div className="flex gap-6">
              <a
                href={portfolioData.socialLinks.linkedin}
                className="text-gray-400 hover:text-[#8BA888] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`mailto:${portfolioData.socialLinks.email}`}
                className="text-gray-400 hover:text-[#8BA888] transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
          <Separator className="my-8 bg-gray-700" />
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
