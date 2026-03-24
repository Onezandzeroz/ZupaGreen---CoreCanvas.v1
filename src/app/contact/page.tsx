'use client';
import Link from 'next/link';
import { useState, Suspense } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useForm } from "@/hooks/useForm";
import { z } from "zod";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Users,
  Building,
  CheckCircle,
  AlertCircle,
  Send,
  Calendar,
  FileText,
  Wrench,
  Star,
  ArrowRight,
  ArrowDown
} from "lucide-react";
import { SearchParamsHandler } from "./SearchParamsHandler";

// Define form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Navn skal være mindst 2 tegn'),
  company: z.string().optional(),
  email: z.string().email('Indtast en gyldig email'),
  phone: z.string().min(8, 'Telefonnummer skal være mindst 8 tegn'),
  service: z.string().optional(),
  message: z.string().min(10, 'Besked skal være mindst 10 tegn'),
});

export default function ContactPage() {
  const [showScrollIndicator, setShowScrollIndicator] = useState(false);
  
  // Initialize form with validation
  const {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setFieldValue
  } = useForm({
    initialValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    },
    schema: contactSchema,
    onSubmit: async (formData) => {
      try {
        // Submit to API
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Der opstod en fejl under afsendelse.');
        }
        console.log('Form submitted successfully:', data);
      } catch (error) {
        console.error('Form submission error:', error);
        throw error;
      }
    },
    validateOnChange: false,
    validateOnBlur: false,
  });
  
  const services = [
    "Boligventilation",
    "Komfortventilation", 
    "Industriventilation",
    "Energioptimering",
    "Affugtning & Befugtning",
    "Projektering",
    "Indregulering",
    "Service & Vedligehold",
    "Andet"
  ];
  const offices = [
    {
      name: "Hovedkontor - Fredericia",
      address: "Karetmagervej 27, 7000 Fredericia",
      phone: "+45 75 95 44 22",
      email: "info@deberventilation.dk",
      hours: "Man-Fre: 08:00-16:00",
      map: "Fredericia"
    },
    {
      name: "Afdeling - Aarhus",
      address: "Bogøvej 15, 8382 Hinnerup",
      phone: "+45 75 95 44 24",
      email: "info@deberventilation.dk",
      hours: "Man-Fre: 08:00-16:00",
      map: "Aarhus"
    }
  ];
  const emergencyContacts = [
    {
      service: "Akut Service",
      phone: "+45 75 95 44 22",
      description: "24/7 akut service for eksisterende kunder",
      availability: "24 Timer i døgnet",
      is24_7: true,
      available: true
    },
    {
      service: "Teknisk Support",
      phone: "+45 75 95 44 25",
      description: "Teknisk hjælp og fejlfinding",
      availability: "Man-Fre: 08:00-16:00",
      is24_7: false,
      available: true
    },
    {
      service: "Salg & Rådgivning",
      phone: "+45 75 95 44 26",
      description: "Nye projekter og rådgivning",
      availability: "Man-Fre: 08:00-16:00",
      is24_7: false,
      available: true
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Suspense boundary for useSearchParams */}
      <Suspense fallback={null}>
        <SearchParamsHandler 
          setFieldValue={setFieldValue} 
          setShowScrollIndicator={setShowScrollIndicator} 
        />
      </Suspense>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 h-[30vh] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Kontakt Os
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Vi er klar til at hjælpe dig med dine ventilationsbehov. 
              Uanset om du har brug for rådgivning, et tilbud eller akut assistance, 
              så står vores erfarne team klar til at hjælpe.
            </p>
          </div>
        </div>
      </section>
      {/* Contact Form and Offices */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left Column - Contact Form */}
              <div className="flex flex-col">
                <div className="mb-8">
                  <h2 className="tech-heading text-3xl font-bold text-gray-900 mb-4">
                    Send os en besked
                  </h2>
                  <p className="tech-text text-lg text-gray-600">
                    Udfyld formularen, så kontakter vi dig hurtigst muligt.
                  </p>
                </div>
                
                <div id="contact-form" className="flex-1">
                  {isSubmitted ? (
                    <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 h-full shadow-lg">
                      <CardContent className="p-8 flex flex-col items-center justify-center min-h-[400px]">
                        {/* Success Icon with Animation */}
                        <div className="relative mb-6">
                          <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-30"></div>
                          <div className="relative bg-green-100 rounded-full p-4">
                            <CheckCircle className="h-16 w-16 text-green-600" />
                          </div>
                        </div>
                        
                        {/* Success Message */}
                        <div className="text-center mb-8">
                          <h3 className="text-2xl font-bold text-green-800 mb-3">
                            Tak for din henvendelse!
                          </h3>
                          <p className="text-lg text-green-700 max-w-md">
                            Vi har modtaget din besked og kontakter dig snarest.
                          </p>
                        </div>
                        
                        {/* Decorative Line */}
                        <div className="w-24 h-1 bg-gradient-to-r from-green-300 via-green-400 to-green-300 rounded-full mb-8"></div>
                        
                        {/* Reset Button */}
                        <Button 
                          onClick={reset}
                          variant="outline"
                          className="border-green-600 text-green-700 hover:bg-green-600 hover:text-white transition-all duration-300 px-8 py-2"
                        >
                          Send en ny besked
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="tech-card h-full">
                      <CardContent className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-4 h-full flex flex-col" noValidate>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Navn *
                              </label>
                              <Input
                                id="name"
                                name="name"
                                type="text"
                                value={values.name}
                                onChange={handleChange}
                                className={`w-full ${touched.name && errors.name ? 'border-red-500' : ''}`}
                              />
                              {touched.name && errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                              )}
                            </div>
                            <div>
                              <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                                Virksomhed
                              </label>
                              <Input
                                id="company"
                                name="company"
                                type="text"
                                value={values.company}
                                onChange={handleChange}
                                className="w-full"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email *
                              </label>
                              <Input
                                id="email"
                                name="email"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                className={`w-full ${touched.email && errors.email ? 'border-red-500' : ''}`}
                              />
                              {touched.email && errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                              )}
                            </div>
                            <div>
                              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                Telefon *
                              </label>
                              <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={values.phone}
                                onChange={handleChange}
                                className={`w-full ${touched.phone && errors.phone ? 'border-red-500' : ''}`}
                              />
                              {touched.phone && errors.phone && (
                                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                              )}
                            </div>
                          </div>
                          <div>
                            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
                              Service interesse
                            </label>
                            <select
                              id="service"
                              name="service"
                              value={values.service}
                              onChange={handleChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3b5370]"
                            >
                              <option value="">Vælg en service</option>
                              {services.map((service) => (
                                <option key={service} value={service}>
                                  {service}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                              Besked *
                            </label>
                            <Textarea
                              id="message"
                              name="message"
                              rows={5}
                              value={values.message}
                              onChange={handleChange}
                              className={`w-full ${touched.message && errors.message ? 'border-red-500' : ''}`}
                              placeholder="Beskriv dit projekt eller dine behov..."
                            />
                            {touched.message && errors.message && (
                              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                            )}
                          </div>
                          {errors.submit && (
                            <div className="bg-red-50 border border-red-200 rounded-md p-3">
                              <p className="text-red-700 text-sm">{errors.submit}</p>
                            </div>
                          )}
                          <div className="mt-auto pt-4">
                            <Button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full bg-[#3b5370] hover:bg-[#2d3f55]"
                              size="lg"
                            >
                              {isSubmitting ? (
                                <>
                                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                  Sender...
                                </>
                              ) : (
                                <>
                                  <Send className="mr-2 h-5 w-5" />
                                  Send besked
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
              
              {/* Right Column - Vores Kontorer */}
              <div>
                <div className="mb-6">
                  <h2 className="tech-heading text-3xl font-bold text-gray-900 mb-4">
                    Vores Kontorer
                  </h2>
                  <p className="tech-text text-lg text-gray-600">
                    Besøg os på en af vores lokationer eller kontakt os direkte.
                  </p>
                </div>
                <div className="space-y-6">
                  {offices.map((office, index) => (
                    <Card key={index} className="tech-card hover:shadow-xl transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center tech-heading">
                          <Building className="h-5 w-5 mr-2 text-[#3b5370]" />
                          {office.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                            <span className="tech-text text-gray-600">{office.address}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Phone className="h-5 w-5 text-gray-400" />
                            <a href={`tel:${office.phone}`} className="text-[#3b5370] hover:text-[#2d3f55]">
                              {office.phone}
                            </a>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Mail className="h-5 w-5 text-gray-400" />
                            <a href={`mailto:${office.email}`} className="text-[#3b5370] hover:text-[#2d3f55]">
                              {office.email}
                            </a>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Clock className="h-5 w-5 text-gray-400" />
                            <span className="tech-text text-gray-600">{office.hours}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Options */}
      <section id="emergency-contacts" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="tech-card text-center hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-[#3b5370]/10 rounded-full">
                      <Phone className="h-8 w-8 text-[#3b5370]" />
                    </div>
                  </div>
                  <CardTitle className="tech-heading text-lg">{contact.service}</CardTitle>
                  <CardDescription className="tech-text">{contact.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Desktop Version - Availability text */}
                  <div className="hidden md:block space-y-3">
                    <div className="tech-heading text-xl font-bold text-[#3b5370]">
                      {contact.phone}
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text text-sm text-[#3b5370]">
                        {contact.is24_7 ? 'Tilgængelig nu' : 'Tilgængelig mellem'}
                      </span>
                    </div>
                    <div className="tech-heading text-lg font-semibold text-[#3b5370]">
                      {contact.availability}
                    </div>
                  </div>
                  
                  {/* Mobile Version - Phone number with button */}
                  <div className="md:hidden space-y-3">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text text-sm text-[#3b5370]">Tilgængelig nu</span>
                    </div>
                    <div className="tech-heading text-2xl font-bold text-[#3b5370]">
                      {contact.phone}
                    </div>
                    <Button variant="outline" className="w-full border-[#3b5370] text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
                      Ring nu
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Quick Info Section - Centered below phone blocks */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-[#3b5370]/5 border-[#3b5370]/20">
              <CardContent className="p-8">
                <h3 className="tech-heading font-semibold text-[#3b5370] mb-6 flex items-center justify-center text-xl">
                  <AlertCircle className="h-6 w-6 mr-3" />
                  Hurtig Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#3b5370]">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">Vi svarer typisk inden for 24 timer på henvendelser</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">Akut service tilgængelig 24/7 for eksisterende kunder</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">Gratis uforpligtende tilbud og rådgivning</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">Dækker hele Danmark med vores servicebiler</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">CVR: 33 05 31 26</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">EAN: 5790002389665</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-[#3b5370]" />
                      <span className="tech-text">Faktura mail: deberventilation@e-scan.dk</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
  
      {/* Service Areas */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="tech-heading text-3xl font-bold text-gray-900 mb-4">
              Vores Serviceområder
            </h2>
            <p className="tech-text text-lg text-gray-600 max-w-2xl mx-auto">
              Vi dækker hele Danmark med særligt fokus på disse områder.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Fredericia", "Kolding", "Vejle", "Horsens",
              "Aarhus", "Odense", "Esbjerg", "Aalborg",
              "København", "Roskilde", "Helsingør", "Næstved"
            ].map((city, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-[#3b5370]/5 transition-colors">
                <MapPin className="h-6 w-6 text-[#3b5370] mx-auto mb-2" />
                <span className="tech-text text-sm font-medium text-gray-700">{city}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="tech-text text-gray-600 mb-4">
              Ser du ikke din by? Vi dækker hele Danmark - kontakt os for mere information.
            </p>
            <Button variant="outline" className="border-[#3b5370] text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
              Se hele dækningsområdet
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="tech-heading text-3xl font-bold text-gray-900 mb-4">
                Ofte Stillede Spørgsmål
              </h2>
              <p className="tech-text text-lg text-gray-600">
                Få svar på de mest almindelige spørgsmål om vores services og kontakt.
              </p>
            </div>
            <div className="space-y-6">
              {[
                {
                  question: "Hvor hurtigt kan I komme ud til akut opgaver?",
                  answer: "For eksisterende kunder med serviceaftaler tilbyder vi 24/7 akut service. For nye kunder stræber vi efter at være fremme inden for 24-48 timer afhængigt af opgavens karakter og placering."
                },
                {
                  question: "Hvad koster et typisk ventilationsprojekt?",
                  answer: "Prisen varierer meget afhængigt af projektets omfang, kompleksitet og valgte løsninger. Vi tilbyder altid gratis uforpligtende tilbud og besøg for at vurdere dine specifikke behov."
                },
                {
                  question: "Tilbyder I finansiering af større projekter?",
                  answer: "Ja, vi har samarbejdspartnere der kan tilbyde finansieringsløsninger til større ventilationsprojekter. Kontakt os for at høre mere om mulighederne."
                },
                {
                  question: "Hvilke garantier giver I på jeres arbejde?",
                  answer: "Vi giver fuld arbejdsgaranti på alle vores installationer. Derudover følger vi producenternes garantier på udstyr, som typisk er 2-5 år afhængigt af produktet."
                }
              ].map((faq, index) => (
                <Card key={index} className="tech-card">
                  <CardContent className="p-6">
                    <h3 className="tech-heading font-semibold text-gray-900 mb-2 flex items-center">
                      <Star className="h-5 w-5 text-[#3b5370] mr-2" />
                      {faq.question}
                    </h3>
                    <p className="tech-text text-gray-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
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
            <p className="text-xl text-primary-foreground/90">
              Uanset om du har brug for et filterskift, et helt nyt ventilationsanlæg eller 
              professionel rådgivning, står vi klar til at hjælpe. Kontakt os i dag for en 
              uforpligtende samtale.
            </p>
          </div>
        </div>
      </section>
      
      {/* Animated Scroll Indicator */}
      {showScrollIndicator && (
        <div 
          className="fixed bottom-8 left-8 z-[9999] cursor-pointer group"
          onClick={() => {
            console.log('Scroll indicator clicked');
            // Scroll to emergency contacts section (phone blocks)
            const element = document.getElementById('emergency-contacts');
            if (element) {
              element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
              });
              setShowScrollIndicator(false);
            }
          }}
        >
          <div className="flex flex-col items-center space-y-3">
            {/* Bouncing Phone Icon */}
            <div className="relative animate-bounce">
              {/* Main bouncing button - 20% smaller */}
              <div className="relative bg-[#3b5370]/70 text-white rounded-full p-[19px] shadow-2xl group-hover:scale-110 transition-all duration-300 border-4 border-white/30">
                <Phone className="h-8 w-8" />
              </div>
              {/* Pulsing Ring Effect - follows bounce movement, 30% more transparent */}
              <div className="absolute inset-0 rounded-full border-4 border-[#3b5370]/42 animate-ping"></div>
              {/* Outer pulsing ring - follows bounce movement, 30% more transparent */}
              <div className="absolute inset-0 rounded-full border-2 border-[#3b5370]/28 animate-ping" style={{ animationDelay: '0.5s' }}></div>
            </div>
            
            {/* Tooltip Text - 30% more transparent */}
            <div className="text-base font-bold text-[#3b5370]/70 bg-white/65 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl border-2 border-[#3b5370]/21 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-y-1">
              <div className="flex items-center space-x-2">
                <span>Se telefonblokke</span>
                <ArrowDown className="h-5 w-5 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
