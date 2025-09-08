import React from 'react';
import Header from './components/Header';
import Section from './components/Section';
import ExperienceCard from './components/ExperienceCard';
import SkillBar from './components/SkillBar';
import EducationCard from './components/EducationCard';
import { Award, Globe, Heart, Users, Target, Brain, Code, BarChart3, Database, FileSpreadsheet, TrendingUp, Link, GraduationCap } from 'lucide-react';

function App() {
  const experiences = [
    {
      title: "CEO Upskill SARL",
      company: "Projet Formafusion",
      location: "Antananarivo, Madagascar",
      period: "2022 - Présent",
      description: "Conception et vente de logiciel de gestion de la formation en ligne : Formafusion. Direction stratégique et développement commercial d'une solution innovante pour la formation digitale.",
      technologies: ["Formation en ligne", "Gestion de projet", "Leadership", "Développement commercial", "Innovation"]
    },
    {
      title: "Consultant Formateur",
      company: "Numerika",
      location: "Antananarivo, Madagascar",
      period: "2015 - Présent",
      description: "J'interviens auprès des ONG, grandes entreprises, Petites et moyennes entreprises dans mes domaines de compétences. Mes références depuis ces 9 ans : Ambatovy, BNI, Orange, BOA, ATW, Axian, Ravinala Airports, et plus de 200 autres entreprises.",
      technologies: ["Power BI", "Excel", "Formation", "Analyse des données", "Conseil en entreprise", "Communication"]
    },
    {
      title: "Propriétaire Gérant Web Agency",
      company: "Newrise",
      location: "Antananarivo, Madagascar",
      period: "2008 - 2014",
      description: "J'ai créé et géré une agence web : Newrise. Nous créons des sites vitrines et des sites e-commerces. Direction d'équipe et gestion complète de projets web pour différents clients.",
      technologies: ["Développement Web", "E-commerce", "Gestion d'équipe", "Marketing digital", "Entrepreneuriat"]
    },
    {
      title: "Comptable",
      company: "Columbia Clothing Company (CCC)",
      location: "Antsirabe, Madagascar",
      period: "2000 - 2007",
      description: "J'ai commencé ma carrière en tant que comptable dans une zone franche textile à Antsirabe, Columbia Clothing Company. Gestion comptable complète et reporting financier.",
      technologies: ["Comptabilité", "Gestion financière", "Reporting", "Contrôle de gestion"]
    }
  ];

  const education = [
    {
      degree: "DSSAE (Diplôme Supérieur Spécialisé en Administration des Entreprises)",
      school: "INSCAE (Institut National de la Statistique et de l'Administration Économique)",
      period: "1996 - 2000",
      description: "Formation spécialisée en administration des entreprises et gestion"
    }
  ];

  const technicalSkills = [
    {
      title: "Microsoft Excel",
      description: "Maîtrise complète de l'outil (formules complexes, tableaux croisés dynamiques, Power Query, macros VBA, etc.)",
      icon: <FileSpreadsheet className="text-green-600" size={16} />
    },
    {
      title: "Microsoft Power BI", 
      description: "Maîtrise complète de l'outil (connexion aux données, modélisation, DAX, création de rapports et de tableaux de bord interactifs)",
      icon: <BarChart3 className="text-blue-600" size={16} />
    },
    {
      title: "Intégration Excel/Power BI",
      description: "Compréhension de comment ces deux outils interagissent et se complètent dans un flux de travail data",
      icon: <Link className="text-purple-600" size={16} />
    },
    {
      title: "Intelligence artificielle",
      description: "Utilisation pratique de l'IA pour l'optimisation des processus métier, l'automatisation des tâches répétitives et l'amélioration de l'analyse de données",
      icon: <Brain className="text-violet-600" size={16} />
    },
    {
      title: "Formation Professionnelle",
      description: "Pédagogie pour adultes, conception de supports de formation, animation de groupes, évaluation des acquis, gestion d'une salle de cours (virtuelle ou physique)",
      icon: <GraduationCap className="text-orange-600" size={16} />
    }
  ];

  const languages = [
    { skill: "Malagasy", level: 100 },
    { skill: "Français", level: 95 },
    { skill: "Anglais", level: 80 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <main className="max-w-6xl mx-auto p-4 md:p-6 main-print">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 compact-layout">
          {/* Colonne principale */}
          <div className="lg:col-span-2">
            {/* À propos */}
            <Section title="À propos">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-700 leading-relaxed mb-3 text-sm text-print-sm">
                  Passionné de données, d'analyse et de communication, j'aide les autres à mettre à jour 
                  leurs compétences, ou à acquérir de nouvelles compétences. J'accompagne régulièrement 
                  près de plus de 300 personnes par an en analyse des besoins, conseils, formation, 
                  évaluation et suivi dans mes domaines de compétences.
                </p>
                <p className="text-gray-700 leading-relaxed text-sm text-print-sm">
                  Fort d'une expérience de plus de 20 ans dans l'entrepreneuriat et la formation, 
                  je continue d'innover dans le domaine de l'analyse décisionnelle et de la communication 
                  d'entreprise, en aidant les organisations à optimiser leurs performances grâce aux données.
                </p>
              </div>
            </Section>

            {/* Expérience professionnelle */}
            <Section title="Expérience Professionnelle">
              {experiences.map((exp, index) => (
                <div key={index} className="experience-card">
                  <ExperienceCard {...exp} />
                </div>
              ))}
            </Section>

            {/* Formation */}
            <Section title="Formation">
              <div className="bg-white rounded-lg p-4 shadow-sm education-card">
                {education.map((edu, index) => (
                  <EducationCard key={index} {...edu} />
                ))}
              </div>
            </Section>

            {/* Références clients */}
            <Section title="Principales Références">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-gray-700 mb-3 text-sm text-print-sm">
                  Plus de 200 entreprises accompagnées depuis 2015, incluant :
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["Ambatovy", "BNI", "Orange", "BOA", "ATW", "Axian", "Ravinala Airports", "+ 200 autres"].map((client, index) => (
                    <div key={index} className="bg-gray-50 p-2 rounded-lg text-center">
                      <span className="text-gray-700 font-medium text-xs text-print-xs">{client}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Compétences détaillées */}
            <Section title="Compétences Clés">
              <div className="bg-white rounded-lg p-4 shadow-sm skill-section">
                {technicalSkills.map((skill, index) => (
                  <div key={index} className="mb-4 pb-4 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-start gap-2">
                      {skill.icon}
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 text-sm text-print-sm mb-2">{skill.title}</h4>
                        <p className="text-gray-600 text-xs leading-relaxed text-print-xs">{skill.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Langues */}
            <Section title="Langues">
              <div className="bg-white rounded-lg p-4 shadow-sm skill-section">
                {languages.map((lang, index) => (
                  <SkillBar key={index} {...lang} color="bg-green-500" />
                ))}
              </div>
            </Section>

            {/* Statistiques */}
            <Section title="Impact">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary-600">300+</div>
                    <p className="text-gray-600 text-xs text-print-xs">Personnes formées par an</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">200+</div>
                    <p className="text-gray-600 text-xs text-print-xs">Entreprises accompagnées</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">20+</div>
                    <p className="text-gray-600 text-xs text-print-xs">Années d'expérience</p>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-8 print:hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 Raveloson Levy. Tous droits réservés.
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Expert en Microsoft Power BI et Microsoft Excel - Madagascar
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
