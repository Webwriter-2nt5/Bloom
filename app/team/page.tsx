import Image from 'next/image';
import { team } from '@/lib/data/team';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { Linkedin } from 'lucide-react';

export default function TeamPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">The People Behind Your Perfect Garden</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          We are landscape architects, master masons, certified arborists, and horticulturalists united by a single passion: crafting enduring outdoor spaces.
        </p>
      </section>

      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((member) => (
              <div key={member.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
                <div className="relative aspect-square overflow-hidden bg-stone/20">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {member.linkedin && (
                    <a href={member.linkedin} className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-forest hover:text-gold transition-colors z-10">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
                <div className="p-8">
                  <h2 className="font-serif text-2xl font-bold mb-1">{member.name}</h2>
                  <div className="text-moss font-medium mb-4">{member.role}</div>
                  <p className="text-forest/70 mb-6">{member.bio}</p>
                  
                  <div className="space-y-4 pt-4 border-t border-stone/50">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-2">Specialties</div>
                      <div className="flex flex-wrap gap-2">
                        {member.specialties.map(spec => (
                          <span key={spec} className="bg-stone/30 text-forest text-xs font-medium px-2 py-1 rounded-md">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                    {member.certifications && (
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-2">Certifications</div>
                        <div className="flex flex-wrap gap-2">
                          {member.certifications.map(cert => (
                            <span key={cert} className="bg-gold/10 text-forest text-xs font-medium px-2 py-1 rounded-md flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
