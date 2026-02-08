import { Card } from '../components/ui/Card';
import { Award, BookOpen, Users, Heart } from 'lucide-react';
import raviConferenceFull from '../assets/ravi_conference_full.jpg';

export default function About() {
  const experiences = [
    {
      year: 'Current',
      title: 'Consultant Psychiatrist',
      description: 'Private Practice & Hospital Affiliations in Pokhara, Nepal.',
    },
    {
      year: '2019 - Present',
      title: 'Mental Health Advocate',
      description: 'Conducting workshops and community outreach programs to destigmatize mental health.',
    },
    {
      year: '2016 - 2019',
      title: 'Senior Resident',
      description: 'Intensive clinical training and management of complex psychiatric cases.',
    },
    {
      year: '2016',
      title: 'Medical Degree Completed',
      description: 'Graduated with focus on Psychiatry and Mental Health.',
    }
  ];

  return (
    <div className="bg-neutral-bg min-h-screen">
      {/* Header */}
      <section className="bg-secondary text-text-main py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-sans mb-4 text-text-main">About Me</h1>
          <p className="text-xl text-text-main/80 max-w-2xl mx-auto font-serif">
            A journey dedicated to understanding the human mind and healing hearts.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-service-mint">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                    <h2 className="text-3xl font-bold text-text-main">My Philosophy</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        I believe that mental health is not just the absence of mental illness, but the presence of well-being. My approach is <span className="font-semibold">patient-centered and compassionate</span>.
                    </p>
                    {/* <p className="text-gray-600 leading-relaxed text-lg">
                        I believe that mental health is not just the absence of mental illness, but the presence of well-being. My approach is <span className="font-semibold text-primary">patient-centered and compassionate</span>.
                    </p> */}
                    <p className="text-gray-600 leading-relaxed">
                        Every individual’s journey is unique. I combine evidence-based psychiatric treatments with lifestyle modifications, psychotherapy, and mindfulness practices to ensure comprehensive care. I strive to create a safe, non-judgmental space where you feel heard and understood.
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="flex items-center space-x-2">
                             <Heart className="text-primary-dark" />
                             <span className="font-medium text-text-main">Empathy First</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <BookOpen className="text-primary-dark" />
                             <span className="font-medium text-text-main">Evidence Based</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <Users className="text-primary-dark" />
                             <span className="font-medium text-text-main">Patient-Centered</span>
                        </div>
                        <div className="flex items-center space-x-2">
                             <Award className="text-primary-dark" />
                             <span className="font-medium text-text-main">Privacy Assured</span>
                        </div>
                    </div>
                </div>
                 <div className="order-1 md:order-2">
                    <img 
                        src={raviConferenceFull}
                        alt="Dr. Ravi Timasina Conference" 
                        className="rounded-2xl shadow-lg w-full object-cover h-[500px]"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Experience & Credentials</h2>
            <p className="text-gray-600 mt-2">8+ Years of Clinical Excellence</p>
          </div>

          <div className="max-w-3xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 h-full w-0.5 bg-gray-200"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center w-full`}>
                  {/* Dot */}
                  <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-sm z-10 mt-1.5 md:mt-0"></div>
                  
                  {/* Content */}
                  <div className="w-full md:w-1/2 pl-8 md:pl-0 md:pr-12 md:text-right">
                     <div className={`${index % 2 === 0 ? 'md:text-left md:pl-12 md:pr-0' : ''}`}>
                        <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-primary-dark text-sm font-bold mb-2">
                        {exp.year}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                        <p className="text-gray-600 mt-2">{exp.description}</p>
                     </div>
                  </div>
                   <div className="w-full md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

       {/* Beyond the Clinic */}
       <section className="py-16 bg-warm-rose">
           <div className="container mx-auto px-4 text-center max-w-4xl">
               <h2 className="text-3xl font-bold text-text-main mb-6">Beyond the Clinic</h2>
               <p className="text-lg text-text-main leading-relaxed mb-8">
                   Healing doesn't just happen within four walls. I am actively involved in community mental health awareness, schools workshops, and corporate wellness programs to build a more resilient society.
               </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="p-6 text-center bg-white shadow-sm">
                        <div className="font-bold text-primary mb-2">School Programs</div>
                        <p className="text-sm text-text-muted">Educating students on stress and emotional regulation.</p>
                    </Card>
                     <Card className="p-6 text-center bg-white shadow-sm">
                        <div className="font-bold text-primary mb-2">Corporate Workshops</div>
                        <p className="text-sm text-text-muted">Managing workplace stress and burnout.</p>
                    </Card>
                     <Card className="p-6 text-center bg-white shadow-sm">
                        <div className="font-bold text-primary mb-2">Public Talks</div>
                        <p className="text-sm text-text-muted">Destigmatizing mental illness in Nepal.</p>
                    </Card>
                </div>
           </div>
       </section>
    </div>
  );
}
