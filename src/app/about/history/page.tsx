'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Award,
  Users,
  Building,
  Shield,
  Clock,
  CheckCircle,
  Star
} from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  const timeline = [
    {
      year: "1976",
      title: "Grundlæggelse af Deber Ventilation",
      description: "Deber Ventilation blev grundlagt i Fredericia af ingeniør Bent Deber og smed Henry Pedersen. De to grundlæggere startede virksomheden med en vision om at levere kvalitetsventilation til både private og erhverv, og lagde fundamentet for en virksomhed bygget på ekspertise og pålidelighed.",
      highlights: ["Grundlæggere: Bent Deber og Henry Pedersen", "Beliggenhed: Fredericia", "Fokus: Kvalitet og service"]
    },
    {
      year: "1980-2004",
      title: "Vækst og udvikling",
      description: "Efter en årrække flyttede Bent Deber til Hjørring, mens Henry Pedersen forblev i Fredericia. De fortsatte deres succesfulde samarbejde i Deber Ventilation og opbyggede en stærk virksomhed med fokus på kvalitet, tidsfrister og overholdelse af priser.",
      highlights: ["Samarbejde på tværs af lokationer", "Vækst i ventilationsbranchen", "Fokus på kvalitet og pålidelighed"]
    },
    {
      year: "2004",
      title: "Generationsskifte",
      description: "Henrys søn, Tom Gram Pedersen, overtog virksomheden i 2004. Samarbejdet med de to tidligere ejere, Bent Deber og Henry Pedersen, fortsatte i en lang årrække, hvilket sikrede en glidende overgang og bevarelse af virksomhedens værdier og ekspertise.",
      highlights: ["Tom Gram Pedersen overtager", "Kontinuitet i samarbejdet", "Bevarelse af virksomhedens værdier"]
    },
    {
      year: "2010",
      title: "Omdannelse til anpartsselskab",
      description: "I 2010 blev Deber Ventilation omdannet til et anpartsselskab i forbindelse med køb af K-Vent ApS. Samtidig købte Jens Andreassen og Andresens VVS sig ind i virksomheden – begge tidligere ejere af K-Vent ApS. Dette markerede en ny æra for virksomheden med styrket kapital og udvidet ekspertise.",
      highlights: ["Omdannelse til ApS", "Opkøb af K-Vent ApS", "Nye ejere med branchekendskab"]
    },
    {
      year: "2015",
      title: "Ejerstruktur ændring",
      description: "I 2015 solgte Jens Andreassen sin andel til Morten Gram Pedersen. Jens forblev dog i sin stilling i Deber Ventilation ApS, hvilket sikrede kontinuitet i ledelsen og bevarelse af den viden og erfaring, han havde bidraget med gennem årene.",
      highlights: ["Morten Gram Pedersen bliver medejer", "Kontinuitet i ledelsen", "Stabilitet i virksomheden"]
    },
    {
      year: "2016-2020",
      title: "Udvidelse af teamet",
      description: "Gennem de sidste par år har virksomheden haft held med at ansætte nye og meget kompetente medarbejdere, hvilket har udvidet mandskabet betydeligt. I dag har flere medarbejdere kørende i marken, hvilket styrker virksomhedens kapacitet og serviceevne.",
      highlights: ["Udvidelse af medarbejderstab", "Større kapacitet", "Forbedret service"]
    },
    {
      year: "2021-Nu",
      title: "Vækst og fremtidssikring",
      description: "Deber Ventilation fortsætter sin udvikling med fokus på at forbedre og effektivisere virksomheden. Virksomheden bestræber sig på at ansætte flere medarbejdere for at kunne tilbyde gode arbejde og ekspertise til større projekter, samtidig med at der prioriteres tid til selv den mindste kunde.",
      highlights: ["Kontinuerlig udvikling", "Fokus på alle kunder", "Fremtidssikring af virksomheden"]
    }
  ];

  const stats = [
    {
      number: "45+",
      label: "års erfaring",
      icon: Calendar
    },
    {
      number: "2000+",
      label: "projekter",
      icon: Building
    },
    {
      number: "500+",
      label: "tilfredse kunder",
      icon: Users
    },
    {
      number: "100%",
      label: "dansk ejet",
      icon: Shield
    }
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
            <span className="text-muted-foreground">Virksomhedshistorie</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#276084] to-[#1e4a66] text-white py-[17px] lg:py-[25px]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Calendar className="h-12 w-12 text-white/80" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Virksomhedshistorie
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Fra grundlæggelsen i 1976 af ingeniør Bent Deber og smed Henry Pedersen
              til i dag at være en anerkendt ventilationsvirksomhed.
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

      {/* Timeline Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Vores Tidslinje
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Følg vores rejse fra grundlæggelsen i 1976 af Bent Deber og Henry Pedersen
              til i dag. Hvert periode har bragt nye udfordringer, muligheder og milepæle
              i vores virksomheds udvikling.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Main timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-primary/20"></div>

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-start">
                    {/* Timeline dot */}
                    <div className="absolute left-8 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center -translate-x-1/2 z-10">
                      <span className="font-bold text-xs">{item.year}</span>
                    </div>

                    {/* Content */}
                    <div className="ml-20 bg-card rounded-lg shadow-sm p-6 flex-1 border">
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="lg:w-2/3">
                          <h3 className="text-xl font-bold mb-3">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.highlights.map((highlight, highlightIndex) => (
                              <Badge key={highlightIndex} variant="secondary" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="lg:w-1/3">
                          <div className="w-full h-48 bg-muted rounded-lg flex items-center justify-center">
                            <Calendar className="h-12 w-12 text-muted-foreground/50" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Philosophy Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores Filosofi
              </h2>
              <p className="text-lg text-muted-foreground">
                De værdier der driver os hver dag.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Vores Forretningsfilosofi</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Deber Ventilation er en virksomhed, hvor kvalitet, tidsfrister og overholdelse af priser er i højsæde. Vi arbejder udelukkende med ventilation, og kan løfte alle opgaver inden for dette område, lige fra et filterskift i et mindre boliganlæg til store anlæg i industri eller i kontor og institutioner.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Vi bestræber os på både glade medarbejdere og kunder. Vores arbejdsområde er ikke begrænset til Trekantsområdet, da vi i dag udfører en del arbejde både på Sjælland, Fyn og Sønderjylland.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Kundeudtalelse</CardTitle>
                </CardHeader>
                <CardContent>
                  <blockquote className="text-muted-foreground leading-relaxed mb-4 italic">
                    &quot;Vi har i mange år samarbejdet med Deber Ventilation, fordi vi altid får generelt gode løsninger, gode opfølgninger på opgaverne og tidsplanen overholdes altid. Vi får altid en god dialog og ærlig snak om tingene og der er aldrig behov for en second opinion. Deadline overholdes altid, som er meget vigtigt for vores forretning og dermed kan vi varmt anbefale Deber Ventilation.&quot;
                  </blockquote>
                  <footer className="text-muted-foreground font-medium">
                    — Tømrer- Snedkermester / Niels Kruse
                  </footer>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores Grundlæggere
              </h2>
              <p className="text-lg text-muted-foreground">
                Mød mændene bag visionen der startede det hele.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-32 h-32 bg-muted rounded-full mx-auto mb-6 flex items-center justify-center">
                      <Users className="h-16 w-16 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Bent Deber</h3>
                    <p className="text-muted-foreground mb-4">
                      <strong>Grundlægger (1976-2004)</strong>
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Ingeniør Bent Deber var en af grundlæggerne af Deber Ventilation.
                      Med sin tekniske baggrund og vision for kvalitetsventilation lagde han
                      sammen med Henry Pedersen fundamentet for virksomheden. Efter en årrække
                      flyttede han til Hjørring, men fortsatte det succesfulde samarbejde
                      med Henry Pedersen.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-32 h-32 bg-muted rounded-full mx-auto mb-6 flex items-center justify-center">
                      <Users className="h-16 w-16 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Henry Pedersen</h3>
                    <p className="text-muted-foreground mb-4">
                      <strong>Grundlægger (1976-2004)</strong>
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Smed Henry Pedersen var med til at grundlægge Deber Ventilation i 1976.
                      Han forblev i Fredericia og var drivkraften i virksomhedens daglige drift
                      og udvikling. Hans fokus på kvalitet, tidsfrister og overholdelse af priser
                      blev centrale værdier i virksomheden, der stadig bæres videre i dag.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Vores Værdier
              </h2>
              <p className="text-lg text-muted-foreground">
                De principper der har styret os siden 1976.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2 text-yellow-500" />
                    Kerneværdier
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
                      <span className="text-sm"><strong>Pålidelighed:</strong> Vi overholder aftaler og tidsfrister</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Ekspertise:</strong> Vi er specialister i ventilation</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm"><strong>Kundeservice:</strong> Vi altid tid til vores kunder</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-primary" />
                    Vores Løfte
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Gennem generationer har vi opbygget en virksomhed baseret på tillid og 
                    faglig stolthed. Vores løfte til dig er:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Ærlig rådgivning og transparent prissætning</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Overholdelse af tidsfrister hver gang</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Kvalitetsarbejde vi står inde for</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-sm">Ingen overraskelser på regningen</span>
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
            <h2 className="text-3xl font-bold mb-4 text-white">
              Lad os skabe historie sammen
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Med 45+ års erfaring er vi klar til at hjælpe dig med din
              næste ventilationsudfordring. Bliv en del af vores historie.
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
