'use client';

import { LatestNewsBlock, TestimonialsBlock, CaseStudiesBlock } from '@/components/deber';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Home, 
  Users, 
  Factory, 
  Zap, 
  Droplets, 
  FileText, 
  Phone,
  CheckCircle
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-visible">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://airmec.co.uk/images/42.jpg"
            alt="Modern ventilation system installation - Professional ventilation solutions by Deber Ventilation"
            className="w-full h-full object-cover object-top"
            style={{ position: 'absolute', inset: 0 }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-6 lg:py-8">
          <div className="max-w-5xl mx-auto text-center">
            {/* Main Heading */}
            <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 text-white leading-tight">
              Vi sikrer det gode 
              <span className="tech-gradient-text bg-clip-text text-transparent block">indeklima</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-sm lg:text-base text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Professionelle ventilationsløsninger fra simple udsugningsanlæg til avancerede 
              komfort- og industrisanlæg
            </p>
            
            {/* Key Benefits */}
            <div className="grid grid-cols-3 gap-2 mb-6 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">45+</div>
                <div className="text-white/80 text-xs">års erfaring</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">1000+</div>
                <div className="text-white/80 text-xs">tilfredse kunder</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-2">
                <div className="text-xl font-bold text-white mb-0">24/7</div>
                <div className="text-white/80 text-xs">service</div>
              </div>
            </div>
            
            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-4">
              <Link href="/contact">
                <Button size="sm" className="text-sm px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transform transition-all duration-200 hover:scale-105 active:scale-95">
                  Få et uforpligtende tilbud
                </Button>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-4 opacity-80">
              <div className="text-white/70 text-xs">Certificeret ventilationsvirksomhed</div>
              <div className="text-white/70 text-xs">•</div>
              <div className="text-white/70 text-xs">Medlem af brancheforeningen</div>
              <div className="text-white/70 text-xs">•</div>
              <div className="text-white/70 text-xs font-medium">Erfaring siden 1976</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Deber Ventilation
            </h2>
            <p className="max-w-2xl mx-auto">
              Med speciale i ventilation siden 1976, leverer vi kvalitetsløsninger hvor 
              præcision, pålidelighed og overholdelse af aftaler er i centrum.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto items-start">
            {[
              "Sundere Indeklima",
              "Øget ejendomsværdi", 
              "Energibesparelse"
            ].map((benefit, index) => {
              const isMiddle = index === 1;
              return (
                <div 
                  key={index} 
                  className={`flex items-center space-x-4 p-8 bg-card border border-border ${
                    isMiddle ? '-mt-4' : 'mt-4'
                  }`}
                >
                  <CheckCircle 
                    className={`${
                      isMiddle ? 'h-10 w-10' : 'h-8 w-8'
                    } text-primary flex-shrink-0`} 
                  />
                  <span className={`font-medium ${
                    isMiddle ? 'text-xl' : 'text-lg'
                  }`}>{benefit}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise and Services Combined */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores ekspertise og services
              </h2>
              <p className="max-w-3xl mx-auto">
                Vi leverer skræddersyede ventilationsløsninger til alle behov - fra små 
                boliganlæg til komplekse industrielle installationer med avanceret styring.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {/* Service Areas */}
              <div className="lg:col-span-2">
                <h3 className="text-xl font-semibold mb-6">Vores kerneområder</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Boligventilation",
                      description: "Optimalt indeklima i private boliger",
                      icon: Home,
                      href: "/services/boligventilation"
                    },
                    {
                      title: "Komfortventilation", 
                      description: "Avancerede systemer til erhverv",
                      icon: Users,
                      href: "/services/komfortventilation"
                    },
                    {
                      title: "Industriventilation",
                      description: "Specialløsninger til industri",
                      icon: Factory,
                      href: "/services/industriventilation"
                    },
                    {
                      title: "Energioptimering",
                      description: "Effektive og besparende løsninger",
                      icon: Zap,
                      href: "/services/energioptimering"
                    },
                    {
                      title: "Affugtning & Befugtning",
                      description: "Præcis klimastyring",
                      icon: Droplets,
                      href: "/services/affugtning-befugtning"
                    },
                    {
                      title: "Projektering",
                      description: "Komplet rådgivning og planlægning",
                      icon: FileText,
                      href: "/services/projektering"
                    }
                  ].map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <Link key={index} href={service.href}>
                        <Card className="hover:shadow-md transition-shadow cursor-pointer">
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                              <Icon className="h-5 w-5 text-primary" />
                              <div>
                                <h4 className="font-medium">{service.title}</h4>
                                <p className="text-sm">{service.description}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
              
              {/* Company Heritage */}
              <div>
                <h3 className="text-xl font-semibold mb-6">Vores historie</h3>
                <Link href="/about/history">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <p className="mb-4">
                        Stiftet i 1976 af ingeniør Bent Deber og smed Henry Pedersen. 
                        Gennem generationer har vi opbygget en virksomhed baseret på 
                        faglig stolthed og kundetilfredshed.
                      </p>
                      <div className="space-y-2">
                        {["Stiftet 1976", "Familiedrevet", "45+ års erfaring", "Fortsat udvikling"].map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
            
            {/* Technical Capabilities */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Teknisk ekspertise</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Balanceret ventilation", "Komplet automatik", "Lydoptimering", "Energibesparelse"].map((capability, idx) => (
                  <div key={idx} className="text-center">
                    <CheckCircle className="h-6 w-6 text-primary mx-auto mb-2" />
                    <span className="text-sm">{capability}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FEATURED PROJECTS SECTION - Content Studio */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Udvalgte projekter
            </h2>
            <p className="max-w-2xl mx-auto">
              Gennem årene har vi gennemført adskillige spændende projekter for både private 
              og erhvervskunder. Her viser vi et udvalg af vores seneste referencer.
            </p>
          </div>
          
          {/* Content from Content Studio */}
          <CaseStudiesBlock />
          
          <div className="text-center mt-8">
            <Link href="/about/cases">
              <Button size="lg" className="px-10 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transform transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
                Se alle projekter
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Testimonials - Dynamic from Content Studio */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Hvad vores kunder siger
            </h2>
            <p className="max-w-2xl mx-auto">
              Tilfredse kunder er vores bedste anbefaling.
            </p>
          </div>
          {/* Content from Content Studio */}
          <TestimonialsBlock />
        </div>
      </section>
      
      {/* LATEST NEWS SECTION - Content Studio */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Nyt i branchen
            </h2>
            <p className="max-w-2xl mx-auto">
              Hold dig opdateret med vores seneste projekter, branchenyheder og virksomhedsinformation.
            </p>
          </div>
          
          {/* Content from Content Studio */}
          <LatestNewsBlock />
          
          <div className="text-center mt-8">
            <Link href="/resources/blog">
              <Button size="lg" className="px-10 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transform transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
                Se alle nyheder
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 tech-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Vi glæder os til at servicere dig
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Uanset om du har brug for et filterskift, et helt nyt ventilationsanlæg eller 
              professionel rådgivning, står vi klar til at hjælpe. Kontakt os i dag for en 
              uforpligtende samtale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact#contact-form">
                <Button size="lg" className="text-lg px-8 py-3 bg-white text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
                  <Phone className="mr-2 h-5 w-5" />
                  Kontakt os direkte
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
