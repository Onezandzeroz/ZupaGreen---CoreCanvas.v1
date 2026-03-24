'use client';

import { useEffect, useState } from 'react';
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  CheckCircle, 
  Star, 
  ArrowRight,
  Phone,
  FileText,
  Calendar,
  MapPin,
  Building,
  TrendingUp,
  Heart,
  Leaf,
  Shield,
  Zap,
  User,
  Award
} from "lucide-react";

interface TeamMember {
  id: string | number;
  name: string;
  position: string;
  bio?: string;
  image: string | null;
  email?: string;
  phone?: string;
  isLeader: boolean;
  department?: string;
  order: number;
}

export default function AboutPage() {
  const [leadership, setLeadership] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await fetch('/api/content/leadership?limit=3');
        const data = await response.json();
        
        if (data.success) {
          setLeadership(data.data);
        }
      } catch (error) {
        console.error('Error fetching leadership:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const milestones = [
    {
      year: "1976",
      title: "Grundlæggelse",
      description: "Deber Ventilation blev grundlagt i Fredericia med fokus på kvalitet og service"
    },
    {
      year: "1985",
      title: "Første Industriprojekt",
      description: "Udførelse af første store industrielle ventilationsprojekt"
    },
    {
      year: "1995",
      title: "Energioptimering",
      description: "Introduktion af energieffektive ventilationsløsninger"
    },
    {
      year: "2010",
      title: "Teknologisk Løft",
      description: "Investering i avanceret teknologi og specialiseret udstyr"
    },
    {
      year: "2020",
      title: "Bæredygtig Fokus",
      description: "Styrket fokus på grønne og bæredygtige ventilationsløsninger"
    },
    {
      year: "2024",
      title: "Innovation",
      description: "Implementering af AI-drevet overvågning og optimering"
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Kvalitet",
      description: "Vi leverer altid løsninger af højeste kvalitet med fokus på holdbarhed og pålidelighed"
    },
    {
      icon: Heart,
      title: "Kundecentreret",
      description: "Vores kunders behov er altid i centrum - vi lytter og rådgiver baseret på jeres specifikke krav"
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Vi følger konstant med i den nyeste teknologi for at levere de bedste løsninger"
    },
    {
      icon: TrendingUp,
      title: "Bæredygtighed",
      description: "Vi fokuserer på energieffektive og miljøvenlige løsninger der gavner både kunde og klima"
    }
  ];

  const stats = [
    {
      number: "45+",
      label: "Års erfaring",
      icon: Calendar
    },
    {
      number: "2000+",
      label: "Fuldførte projekter",
      icon: Building
    },
    {
      number: "500+",
      label: "Tilfredse kunder",
      icon: Users
    },
    {
      number: "25+",
      label: "Specialiserede medarbejdere",
      icon: Star
    }
  ];

  const certifications = [
    {
      name: "DS/EN ISO 9001",
      description: "Kvalitetsledelsessystem",
      icon: Award
    },
    {
      name: "DS/EN ISO 14001",
      description: "Miljøledelsessystem",
      icon: Leaf
    },
    {
      name: "DS/EN ISO 45001",
      description: "Arbejdsmiljøledelsessystem",
      icon: Shield
    },
    {
      name: "Teknologisk Institut",
      description: "Godkendt måleteknisk virksomhed",
      icon: Zap
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#276084] to-[#1e4a66] text-white py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Om Deber Ventilation
            </h1>
            <p className="text-xl leading-relaxed text-white/90">
              Siden 1976 har vi været din pålidelige partner i ventilationsbranchen. 
              Med en stærk tradition for kvalitet, innovation og kundeservice leverer 
              vi ventilationsløsninger der skaber værdi for både private og virksomheder.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Vores Historie
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rejsen fra en lokal ventilationsvirksomhed til en anerkendt 
              brancheleder med fokus på kvalitet og innovation.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className="absolute left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center -translate-x-1/2">
                      <span className="text-primary-foreground text-sm font-bold">{milestone.year.slice(-2)}</span>
                    </div>
                    <div className="ml-12 bg-card border border-border p-6 rounded-lg shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold">{milestone.title}</h3>
                        <Badge variant="outline" className="border-primary text-primary">{milestone.year}</Badge>
                      </div>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link href="/about/history">
              <Button variant="outline" className="px-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Læs mere om vores historie
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Vores Værdier
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vores værdier er fundamentet for alt hvad vi gør. De guider vores 
              beslutninger og handlinger hver dag.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-primary/10 rounded-full">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Certificeringer
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vi er certificeret efter de højeste standarder for kvalitet, 
              miljø og arbejdsmiljø.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-primary/10 rounded-full">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-lg">{cert.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{cert.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Preview Section - Connected to Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Mød Vores Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vores team består af dedikerede fagfolk med mange års erfaring 
              i ventilationsbranchen.
            </p>
          </div>
          
          {loading ? (
            <div className="text-center py-8">Indlæser team...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {leadership.map((member) => (
                <Card key={member.id || member.name} className="text-center">
                  <CardHeader>
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      {member.image ? (
                        <img src={member.image} alt={member.name} className="object-cover" />
                      ) : (
                        <AvatarFallback className="bg-primary/10">
                          <User className="h-12 w-12 text-primary" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription>{member.position}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {member.bio || `${member.name} er en vigtig del af vores team med stor erfaring.`}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/about/team">
              <Button variant="outline" className="px-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Mød hele vores team
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores Beliggenhed
              </h2>
              <p className="text-lg text-muted-foreground">
                Vi er strategisk placeret i Haderslev med nem adgang til hele Danmark.
              </p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-primary" />
                  Deber Ventilation A/S
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Adresse</h4>
                    <p className="text-muted-foreground mb-4">
                      Havrevænget 7<br />
                      6100 Haderslev<br />
                      Danmark
                    </p>
                    <h4 className="font-semibold mb-3">Kontakt</h4>
                    <p className="text-muted-foreground">
                      Telefon: +45 75 82 15 44<br />
                      Email: info@deber.dk<br />
                      Åbningstid: Man-Fre 08:00-16:00
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">CVR Information</h4>
                    <p className="text-muted-foreground mb-4">
                      CVR: 33 05 31 26<br />
                      Virksomhedsform: Anpartsselskab<br />
                      EAN: 5790002389665<br />
                      Faktura mail: deberventilation@e-scan.dk
                    </p>
                    <h4 className="font-semibold mb-3">Serviceområde</h4>
                    <p className="text-muted-foreground">
                      Vi dækker hele Danmark med særligt fokus på 
                      Trekantområdet og Fyn.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#276084] to-[#1e4a66] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Lad os arbejde sammen
            </h2>
            <p className="text-xl mb-6 text-white/90 max-w-2xl mx-auto">
              Uanset om du er privatperson eller virksomhed, så står vi klar 
              til at hjælpe dig med den bedste ventilationsløsning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-3 bg-white text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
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
