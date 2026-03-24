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
  Mail,
  Phone,
  Building,
  Clock,
  Award,
  Briefcase,
  User,
  GraduationCap
} from "lucide-react";

interface TeamMember {
  id: string | number;
  name: string;
  position: string;
  bio?: string;
  image: string | null;
  email?: string;
  phone?: string;
  experience?: string;
  education?: string;
  expertise?: string[];
  certifications?: string[];
  specialties?: string[];
  isLeader: boolean;
  department?: string;
  order: number;
}

export default function TeamPage() {
  const [leadership, setLeadership] = useState<TeamMember[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const [leadersRes, teamRes] = await Promise.all([
          fetch('/api/content/leadership'),
          fetch('/api/content/team?nonLeaders=true')
        ]);
        
        const leadersData = await leadersRes.json();
        const teamData = await teamRes.json();
        
        if (leadersData.success) {
          setLeadership(leadersData.data);
        }
        if (teamData.success) {
          setTeam(teamData.data);
        }
      } catch (error) {
        console.error('Error fetching team:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const stats = [
    {
      number: "20+",
      label: "Specialiserede medarbejdere",
      icon: Users
    },
    {
      number: "300+",
      label: "Samlet års erfaring",
      icon: Clock
    },
    {
      number: "7",
      label: "Afdelinger",
      icon: Building
    },
    {
      number: "18",
      label: "Specialister",
      icon: Award
    }
  ];

  const departments = [
    { name: "Ledelse", description: "Strategisk ledelse og forretningsudvikling", color: "blue" },
    { name: "Teknisk Afdeling", description: "Design, beregning og teknisk rådgivning", color: "green" },
    { name: "Projekt", description: "Projektledelse og kundekontakt", color: "orange" },
    { name: "Service", description: "Service, vedligehold og kundesupport", color: "purple" },
    { name: "Installation", description: "Montage og installation af ventilationsanlæg", color: "pink" },
    { name: "Administration", description: "Økonomi, bogholderi og administration", color: "indigo" },
  ];

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-primary hover:underline">Forside</Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/about" className="text-primary hover:underline">Om Os</Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-muted-foreground">Vores Team</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#276084] to-[#1e4a66] text-white py-[17px] lg:py-[25px]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-12 w-12 text-white/80" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Vores Team
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Mød vores dedikerede team af specialister. Hvert medlem af vores team 
              er specialist inden for sit område. Sammen sørger vi for at hjælpe dér, 
              hvor jeres behov er, samt rådgive jer om de bedste løsninger til netop jeres projekt.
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

      {/* Leadership Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Ledelsen
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mød vores erfarne ledelsesteam der styrer virksomheden med vision, 
              ekspertise og engagement.
            </p>
          </div>
          
          {loading ? (
            <div className="text-center py-8">Indlæser ledelse...</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {leadership.map((leader) => (
                <Card key={leader.id || leader.name} className="hover:shadow-lg transition-shadow text-center">
                  <CardHeader className="pb-2">
                    <Avatar className="w-48 h-48 mx-auto mb-4">
                      {leader.image ? (
                        <img src={leader.image} alt={leader.name} className="object-cover" />
                      ) : (
                        <AvatarFallback className="bg-primary/10">
                          <User className="h-24 w-24 text-primary" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <CardTitle className="text-lg">{leader.name}</CardTitle>
                    <CardDescription className="text-primary font-medium">
                      {leader.position}
                    </CardDescription>
                    {leader.department && (
                      <Badge variant="outline" className="mx-auto mt-1">{leader.department}</Badge>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0">
                    {/* Experience & Education - simple inline */}
                    {(leader.experience || leader.education) && (
                      <div className="text-sm text-muted-foreground mb-3">
                        {leader.experience && <span>{leader.experience} erfaring</span>}
                        {leader.experience && leader.education && <span> • </span>}
                        {leader.education && <span>{leader.education}</span>}
                      </div>
                    )}
                    
                    {/* Bio */}
                    {leader.bio && (
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {leader.bio}
                      </p>
                    )}
                    
                    {/* Contact */}
                    <div className="space-y-1">
                      {leader.email && (
                        <div className="flex items-center justify-center space-x-2 text-sm">
                          <Mail className="h-3 w-3 text-primary" />
                          <a href={`mailto:${leader.email}`} className="text-primary hover:underline text-xs">
                            {leader.email}
                          </a>
                        </div>
                      )}
                      {leader.phone && (
                        <div className="flex items-center justify-center space-x-2 text-sm">
                          <Phone className="h-3 w-3 text-primary" />
                          <a href={`tel:${leader.phone}`} className="text-primary hover:underline text-xs">
                            {leader.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Vores Afdelinger
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Vi er organiseret i specialiserede afdelinger der sikrer ekspertise 
              og effektivitet i alle vores arbejdsområder.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{dept.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{dept.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Vores Specialister
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mød vores team af specialiserede medarbejdere der hver dag leverer 
              ekspertise og kvalitet i alle vores projekter.
            </p>
          </div>
          
          {loading ? (
            <div className="text-center py-8">Indlæser team...</div>
          ) : team.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {team.map((member) => (
                <Card key={member.id || member.name} className="hover:shadow-lg transition-shadow text-center">
                  <CardContent className="p-4">
                    <Avatar className="w-32 h-32 mx-auto mb-3">
                      {member.image ? (
                        <img src={member.image} alt={member.name} className="object-cover" />
                      ) : (
                        <AvatarFallback className="bg-primary/10">
                          <User className="h-16 w-16 text-primary" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <h3 className="font-medium text-sm">{member.name}</h3>
                    <p className="text-xs text-primary font-medium">{member.position}</p>
                    {member.department && (
                      <Badge variant="outline" className="text-xs mt-1">
                        {member.department}
                      </Badge>
                    )}
                    {member.experience && (
                      <p className="text-xs text-muted-foreground mt-1">{member.experience}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              Team information kommer snart...
            </div>
          )}
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores Kultur
              </h2>
              <p className="text-lg text-muted-foreground">
                Vi er mere end bare kolleger - vi er et team der arbejder sammen 
                for at skabe de bedste resultater for vores kunder.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2 text-yellow-500" />
                    Vores Værdier
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Kvalitet:</strong> Vi leverer altid det bedste</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Samarbejde:</strong> Vi lytter og arbejder sammen</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Innovation:</strong> Vi tænker nyt og fremadrettet</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Ansvarlighed:</strong> Vi tager ansvar for vores handlinger</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-primary" />
                    Karrieremuligheder
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Vi er altid på udkig efter nye talenter der vil være med til at 
                    forme fremtiden for ventilation. Vi tilbyder:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Faglig udvikling og efteruddannelse</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Gode arbejdsforhold og fleksibilitet</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Konkurrencedygtige løn- og ansættelsesvilkår</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Et godt socialt arbejdsmiljø</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#276084] to-[#1e4a66] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Har du spørgsmål til vores team?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Vores erfarne team står klar til at hjælpe dig med rådgivning, 
              tilbud eller svar på dine spørgsmål om ventilation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-3 bg-white text-[#3b5370] hover:bg-[#3b5370] hover:text-white">
                  <Mail className="mr-2 h-5 w-5" />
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
