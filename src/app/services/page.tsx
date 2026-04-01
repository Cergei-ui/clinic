'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Brain, Eye, Bone, Baby, Stethoscope, ChevronRight } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const services = [
  { 
    icon: Heart, 
    title: 'Кардиология', 
    desc: 'Диагностика и лечение сердечно-сосудистых заболеваний',
    features: ['ЭКГ', 'УЗИ сердца', 'Холтеровское мониторирование', 'Лечение аритмии', 'Реабилитация после инфаркта'],
    price: 'от 2 500 ₽'
  },
  { 
    icon: Brain, 
    title: 'Неврология', 
    desc: 'Лечение заболеваний нервной системы',
    features: ['ЭЭГ', 'Консультация невролога', 'Лечение мигрени', 'Восстановление после инсульта', 'Лечение остеохондроза'],
    price: 'от 2 000 ₽'
  },
  { 
    icon: Eye, 
    title: 'Офтальмология', 
    desc: 'Полное обследование и лечение зрения',
    features: ['Проверка зрения', 'Измерение внутриглазного давления', 'Подбор очков', 'Лечение катаракты', 'Лазерная коррекция'],
    price: 'от 1 500 ₽'
  },
  { 
    icon: Bone, 
    title: 'Ортопедия', 
    desc: 'Лечение опорно-двигательного аппарата',
    features: ['Рентген', 'МРТ суставов', 'Лечение артроза', 'Реабилитация после травм', 'Инъекции в суставы'],
    price: 'от 3 000 ₽'
  },
  { 
    icon: Baby, 
    title: 'Педиатрия', 
    desc: 'Наблюдение и лечение детей',
    features: ['Патронаж новорождённых', 'Вакцинация', 'Плановые осмотры', 'Лечение детских болезней', 'Вызов на дом'],
    price: 'от 1 800 ₽'
  },
  { 
    icon: Stethoscope, 
    title: 'Терапия', 
    desc: 'Общая диагностика и лечение',
    features: ['Консультация терапевта', 'Общий анализ крови', 'Биохимический анализ', 'Вакцинация', 'Справки и медкнижки'],
    price: 'от 1 500 ₽'
  },
]

export default function ClinicServices() {
  return (
    <>
      {/* Hero */}
      <section className="py-32 bg-gradient-to-br from-teal-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <span className="text-teal-600 text-sm tracking-wider font-medium">Услуги</span>
            <h1 className="text-5xl sm:text-6xl font-light mt-4">Направления клиники</h1>
            <p className="text-lg text-stone-600 mt-6 leading-relaxed">
              Современные методы диагностики и лечения в одном месте
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.15 }}
                className="group p-8 border border-stone-100 hover:border-teal-200 hover:shadow-lg transition-all"
              >
                <service.icon className="w-12 h-12 text-teal-500" />
                <h2 className="text-2xl font-medium mt-6">{service.title}</h2>
                <p className="text-stone-500 mt-2">{service.desc}</p>
                
                <ul className="mt-6 space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-stone-600">
                      <ChevronRight className="w-4 h-4 text-teal-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-stone-100">
                  <span className="text-teal-600 font-bold">{service.price}</span>
                  <Link 
                    href="/contact"
                    className="px-6 py-2 bg-teal-600 text-white text-sm rounded-full hover:bg-teal-700 transition-colors"
                  >
                    Записаться
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-light">Нужна консультация?</h2>
            <p className="text-teal-100 mt-4">
              Свяжитесь с нами для записи к специалисту
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link 
                href="/contact"
                className="px-8 py-4 bg-white text-teal-600 hover:bg-teal-50 transition-colors rounded-full"
              >
                Записаться на приём
              </Link>
              <Link 
                href="/doctors"
                className="px-8 py-4 border border-white hover:bg-white/10 transition-colors rounded-full"
              >
                Наши врачи
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
