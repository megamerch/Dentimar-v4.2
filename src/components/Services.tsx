import { Smile, Shield, Sparkles, Stethoscope, Heart, Zap, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Smile,
      titleKey: 'services.general',
      descKey: 'services.general.desc',
      link: '/services/general-dentistry'
    },
    {
      icon: Sparkles,
      titleKey: 'services.cosmetic',
      descKey: 'services.cosmetic.desc',
      link: '/services/cosmetic-dentistry'
    },
    {
      icon: Shield,
      titleKey: 'services.implants',
      descKey: 'services.implants.desc',
      link: '/services/dental-implants'
    },
    {
      icon: Heart,
      titleKey: 'services.pediatric',
      descKey: 'services.pediatric.desc',
      link: '/services/pediatric-care'
    },
    {
      icon: Stethoscope,
      titleKey: 'services.orthodontics',
      descKey: 'services.orthodontics.desc',
      link: '/services/orthodontics'
    },
    {
      icon: Zap,
      titleKey: 'services.emergency',
      descKey: 'services.emergency.desc',
      link: '/services/emergency-care'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <a
                key={index}
                href={service.link}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer"
              >
                <div className="bg-navy-700 rounded-lg w-14 h-14 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {t(service.titleKey)}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {t(service.descKey)}
                </p>
                <div className="flex items-center gap-2 text-navy-700 font-medium group-hover:text-cyan-500 transition-colors">
                  {t('services.learnmore')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
