import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Mail, Phone, MapPin, Linkedin, Download, Menu, X, Briefcase, GraduationCap, Eye, Calendar, Workflow, CheckCircle, Palette, Languages, Send, Flower2, Sparkles, Heart, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';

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
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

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
    <div className="min-h-screen bg-[#FFF5E1]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF3E0]/95 backdrop-blur-sm border-b-2 border-[#D4A59A]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flower2 className="text-[#D4A59A]" size={24} />
            <h1 className="text-2xl font-bold text-[#5D4E37]" style={{ fontFamily: 'Lora, serif' }}>
              {portfolioData.personal.name.split(' ')[0]}
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-sm font-medium transition-all ${
                  activeSection === item.toLowerCase() 
                    ? 'text-[#C9A58C] font-semibold' 
                    : 'text-[#8B7355] hover:text-[#C9A58C]'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => setPortfolioOpen(true)}
              className="text-sm font-medium text-[#8B7355] hover:text-[#C9A58C] transition-all flex items-center gap-1"
            >
              <ImageIcon size={16} />
              Portfolio
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#5D4E37]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-[#FAF3E0] border-t border-[#D4A59A]/20 px-6 py-4 flex flex-col gap-4">
            {['Home', 'About', 'Skills', 'Experience', 'Education', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`text-left text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase() ? 'text-[#C9A58C]' : 'text-[#8B7355]'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => {
                setPortfolioOpen(true);
                setMobileMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-[#8B7355] flex items-center gap-2"
            >
              <ImageIcon size={16} />
              Portfolio
            </button>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section 
        id="home" 
        className="pt-32 pb-24 px-6 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFE5CC 0%, #FFF5E1 50%, #FAF3E0 100%)'
        }}
      >
        {/* Decorative Flowers */}
        <div className="absolute top-10 right-10 opacity-20">
          <Flower2 className="text-[#D4A59A]" size={120} />
        </div>
        <div className="absolute bottom-10 left-10 opacity-20">
          <Flower2 className="text-[#C9A58C]" size={80} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="text-[#D4A59A]" size={24} />
              <Badge className="bg-[#D4A59A] text-white px-6 py-2 text-sm rounded-full">
                Open to Opportunities
              </Badge>
              <Sparkles className="text-[#D4A59A]" size={24} />
            </div>
            
            <h1
              className="text-5xl md:text-7xl font-bold mb-6 text-[#5D4E37] leading-tight"
              style={{ fontFamily: 'Lora, serif' }}
            >
              {portfolioData.personal.name}
            </h1>
            
            <p className="text-2xl md:text-3xl text-[#C9A58C] mb-8 font-medium">
              {portfolioData.personal.title}
            </p>
            
            <p className="text-lg text-[#8B7355] mb-12 leading-relaxed max-w-3xl mx-auto">
              {portfolioData.personal.tagline}
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#D4A59A] hover:bg-[#C9A58C] text-white px-10 py-7 text-lg rounded-full transition-all hover:shadow-2xl hover:scale-105"
              >
                <Heart className="mr-2" size={20} />
                Let's Connect
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#D4A59A] text-[#8B7355] hover:bg-[#D4A59A] hover:text-white px-10 py-7 text-lg rounded-full transition-all"
                onClick={() => window.open(portfolioData.resumeUrl, '_blank')}
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </Button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            {[
              { icon: MapPin, label: 'Location', value: portfolioData.personal.location },
              { icon: Mail, label: 'Email', value: portfolioData.personal.email, link: `https://mail.google.com/mail/?view=cm&to=${portfolioData.personal.email}` },
              { icon: Phone, label: 'Phone', value: portfolioData.personal.phone, link: `tel:${portfolioData.personal.phone}` }
            ].map((item, index) => (
              <Card key={index} className="border-none shadow-lg bg-white/80 backdrop-blur-sm rounded-2xl hover:shadow-xl transition-all">
                <CardContent className="pt-6 pb-6 text-center">
                  <div className="bg-gradient-to-br from-[#FFE5CC] to-[#D4A59A] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <item.icon className="text-[#5D4E37]" size={20} />
                  </div>
                  <p className="text-xs text-[#8B7355] mb-1 font-medium">{item.label}</p>
                  {item.link ? (
                    <a href={item.link} target="_blank" className="text-sm text-[#5D4E37] hover:text-[#C9A58C] transition-colors font-medium">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-[#5D4E37] font-medium">{item.value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white relative">
        <div className="absolute top-0 right-0 opacity-10">
          <Flower2 className="text-[#D4A59A]" size={200} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#D4A59A]"></div>
              <Flower2 className="text-[#D4A59A]" size={28} />
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#D4A59A]"></div>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#5D4E37] mb-6"
              style={{ fontFamily: 'Lora, serif' }}
            >
              About Me
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="border-none shadow-xl bg-gradient-to-br from-[#FFF5E1] to-[#FFE5CC] rounded-3xl mb-12">
              <CardContent className="p-10">
                <p className="text-lg text-[#5D4E37] leading-relaxed text-center">
                  {portfolioData.personal.bio}
                </p>
              </CardContent>
            </Card>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Sparkles, title: 'Cross-Cultural Expertise', desc: 'Japan-Philippines collaboration' },
                { icon: Heart, title: 'Detail-Oriented', desc: 'Meticulous & precise work' },
                { icon: Flower2, title: 'Remote Ready', desc: 'Proven remote collaboration' }
              ].map((item, index) => (
                <Card key={index} className="border-2 border-[#D4A59A]/30 hover:border-[#D4A59A] hover:shadow-xl transition-all rounded-2xl bg-white group">
                  <CardContent className="pt-8 pb-6 text-center">
                    <div className="bg-gradient-to-br from-[#FFE5CC] to-[#D4A59A] w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <item.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-semibold text-lg text-[#5D4E37] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#8B7355]">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-[#FFF5E1] relative">
        <div className="absolute bottom-0 left-0 opacity-10">
          <Flower2 className="text-[#C9A58C]" size={150} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#D4A59A]"></div>
              <Flower2 className="text-[#D4A59A]" size={28} />
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#D4A59A]"></div>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#5D4E37] mb-6"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Skills & Expertise
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.skills.map((skill, index) => {
              const IconComponent = iconMap[skill.icon] || Eye;
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-2xl transition-all hover:translate-y-[-6px] bg-white rounded-3xl group"
                >
                  <CardContent className="pt-10 pb-8 text-center">
                    <div className="bg-gradient-to-br from-[#FFE5CC] via-[#D4A59A] to-[#C9A58C] w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all">
                      <IconComponent className="text-white" size={32} />
                    </div>
                    <h3 className="font-semibold text-xl text-[#5D4E37] mb-4">{skill.name}</h3>
                    <div className="relative">
                      <div className="w-full bg-[#FAF3E0] rounded-full h-3 mb-2">
                        <div
                          className="bg-gradient-to-r from-[#D4A59A] to-[#C9A58C] h-3 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                      <p className="text-sm font-medium text-[#C9A58C]">{skill.level}% Proficiency</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-white relative">
        <div className="absolute top-20 right-20 opacity-10">
          <Flower2 className="text-[#D4A59A]" size={180} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#D4A59A]"></div>
              <Flower2 className="text-[#D4A59A]" size={28} />
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#D4A59A]"></div>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#5D4E37] mb-6"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Work Experience
            </h2>
          </div>
          
          <div className="space-y-8">
            {portfolioData.experience.map((exp, index) => (
              <Card
                key={exp.id}
                className="border-none shadow-xl hover:shadow-2xl transition-all bg-gradient-to-br from-[#FFF5E1] to-white rounded-3xl group"
              >
                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-gradient-to-br from-[#FFE5CC] to-[#D4A59A] p-4 rounded-2xl group-hover:scale-110 transition-transform flex-shrink-0">
                        <Briefcase className="text-white" size={28} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-[#5D4E37] mb-2">{exp.title}</CardTitle>
                        <CardDescription className="text-base">
                          <span className="font-semibold text-[#C9A58C]">{exp.company}</span>
                        </CardDescription>
                        <div className="flex items-center gap-2 text-sm text-[#8B7355] mt-2">
                          <MapPin size={16} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className="bg-gradient-to-r from-[#D4A59A] to-[#C9A58C] text-white rounded-full px-4">
                        {exp.type}
                      </Badge>
                      <p className="text-sm text-[#8B7355]">
                        {exp.startDate} - {exp.endDate}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="bg-[#D4A59A]/20 p-1 rounded-full mt-1 flex-shrink-0">
                          <div className="w-2 h-2 bg-[#D4A59A] rounded-full"></div>
                        </div>
                        <span className="text-[#5D4E37]">{resp}</span>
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
      <section id="education" className="py-24 px-6 bg-[#FFF5E1] relative">
        <div className="absolute bottom-10 right-10 opacity-10">
          <Flower2 className="text-[#C9A58C]" size={160} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#D4A59A]"></div>
              <Flower2 className="text-[#D4A59A]" size={28} />
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#D4A59A]"></div>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#5D4E37] mb-6"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Education
            </h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {portfolioData.education.map((edu, index) => (
              <Card
                key={index}
                className="border-none shadow-2xl bg-gradient-to-br from-[#FFE5CC] to-[#D4A59A] text-white rounded-3xl"
              >
                <CardHeader>
                  <div className="flex items-start gap-6">
                    <div className="bg-white/20 backdrop-blur-sm p-5 rounded-2xl">
                      <GraduationCap size={36} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl mb-4 text-white" style={{ fontFamily: 'Lora, serif' }}>
                        {edu.degree}
                      </CardTitle>
                      <CardDescription className="text-xl text-white/90 font-semibold mb-4">
                        {edu.school}
                      </CardDescription>
                      <p className="text-white/80 leading-relaxed">{edu.description}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 opacity-10">
          <Flower2 className="text-[#D4A59A]" size={200} />
        </div>
        <div className="absolute bottom-0 right-0 opacity-10">
          <Flower2 className="text-[#C9A58C]" size={180} />
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-[#D4A59A]"></div>
              <Flower2 className="text-[#D4A59A]" size={28} />
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-[#D4A59A]"></div>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-[#5D4E37] mb-6"
              style={{ fontFamily: 'Lora, serif' }}
            >
              Let's Work Together
            </h2>
            <p className="text-lg text-[#8B7355] max-w-2xl mx-auto leading-relaxed">
              I'm currently open to new opportunities in content coordination, graphic design, and localization. 
              I'd love to hear from you!
            </p>
          </div>
          
          <Card className="border-none shadow-2xl bg-gradient-to-br from-[#FFF5E1] to-[#FFE5CC] rounded-3xl p-8 mb-12">
            <div className="grid sm:grid-cols-4 gap-6">
              {[
                { icon: Mail, label: 'Email Me', value: portfolioData.personal.email, link: `https://mail.google.com/mail/?view=cm&to=${portfolioData.personal.email}` },
                { icon: Phone, label: 'Call Me', value: portfolioData.personal.phone, link: `tel:${portfolioData.personal.phone}` },
                { icon: MapPin, label: 'Visit Me', value: portfolioData.personal.location },
                { icon: Linkedin, label: 'Connect', value: 'LinkedIn Profile', link: portfolioData.socialLinks.linkedin }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-gradient-to-br from-[#D4A59A] to-[#C9A58C] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="text-white" size={28} />
                  </div>
                  <h3 className="font-semibold text-base text-[#5D4E37] mb-2">{item.label}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      className="text-sm text-[#8B7355] hover:text-[#C9A58C] transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-[#8B7355]">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </Card>
          
          <div className="text-center">
            <Button
              className="bg-gradient-to-r from-[#D4A59A] to-[#C9A58C] hover:from-[#C9A58C] hover:to-[#D4A59A] text-white px-12 py-7 text-lg rounded-full transition-all hover:shadow-2xl hover:scale-105"
              onClick={() => window.open(`https://mail.google.com/mail/?view=cm&to=${portfolioData.personal.email}`, '_blank')}
            >
              <Send className="mr-2" size={20} />
              Send Me a Message
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#D4A59A] to-[#C9A58C] text-white py-12 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <Flower2 size={120} />
        </div>
        <div className="absolute bottom-0 left-0 opacity-10">
          <Flower2 size={100} />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 justify-center md:justify-start" style={{ fontFamily: 'Lora, serif' }}>
                <Flower2 size={24} />
                {portfolioData.personal.name}
              </h3>
              <p className="text-white/90">{portfolioData.personal.title}</p>
            </div>
            <div className="flex gap-4">
              <a
                href={portfolioData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&to=${portfolioData.socialLinks.email}`}
                target="_blank"
                className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-all hover:scale-110"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
          <Separator className="bg-white/30 mb-8" />
          <p className="text-center text-white/80 text-sm flex items-center justify-center gap-2">
            © {new Date().getFullYear()} {portfolioData.personal.name}. Crafted with 
            <Heart size={16} className="text-white" /> and care.
          </p>
        </div>
      </footer>

      {/* Portfolio Dialog */}
      <Dialog open={portfolioOpen} onOpenChange={setPortfolioOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-[#FFF5E1]">
          <DialogHeader>
            <div className="flex items-center justify-center gap-3 mb-2">
              <Flower2 className="text-[#D4A59A]" size={28} />
              <DialogTitle className="text-3xl text-[#5D4E37]" style={{ fontFamily: 'Lora, serif' }}>
                My Creative Work
              </DialogTitle>
              <Flower2 className="text-[#D4A59A]" size={28} />
            </div>
            <DialogDescription className="text-center text-[#8B7355]">
              Real Estate Content Posting & Design Projects
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {portfolioData.portfolio.map((project) => (
              <Card
                key={project.id}
                className="border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer group bg-white rounded-2xl overflow-hidden"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <ExternalLink className="text-white" size={24} />
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge className="bg-gradient-to-r from-[#D4A59A] to-[#C9A58C] text-white rounded-full mb-3">
                    {project.type}
                  </Badge>
                  <h3 className="font-semibold text-lg text-[#5D4E37] mb-2">{project.title}</h3>
                  <p className="text-sm text-[#8B7355] mb-3">{project.description}</p>
                  <div className="flex items-center gap-2 text-xs text-[#C9A58C]">
                    <MapPin size={14} />
                    <span>{project.location}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Project Detail Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-[#FFF5E1] max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#5D4E37]" style={{ fontFamily: 'Lora, serif' }}>
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-[#8B7355]">
                  {selectedProject.type} • {selectedProject.client}
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full rounded-2xl shadow-xl max-h-[60vh] object-contain"
                />
                
                <div className="mt-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-[#5D4E37] mb-2">Project Details</h4>
                    <p className="text-[#8B7355]">{selectedProject.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[#8B7355]">
                    <MapPin size={18} className="text-[#D4A59A]" />
                    <span>{selectedProject.location}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, index) => (
                      <Badge key={index} className="bg-[#FAF3E0] text-[#8B7355] border border-[#D4A59A]/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Portfolio;
