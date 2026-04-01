'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Shield, Award, Clock, Heart, Brain, Eye, Bone, Baby, Stethoscope } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const services = [
  { icon: Heart, title: 'Кардиология', desc: 'Диагностика и лечение сердечно-сосудистых заболеваний' },
  { icon: Brain, title: 'Неврология', desc: 'Лечение заболеваний нервной системы' },
  { icon: Eye, title: 'Офтальмология', desc: 'Полное обследование и лечение зрения' },
  { icon: Bone, title: 'Ортопедия', desc: 'Лечение опорно-двигательного аппарата' },
  { icon: Baby, title: 'Педиатрия', desc: 'Наблюдение и лечение детей' },
  { icon: Stethoscope, title: 'Терапия', desc: 'Общая диагностика и лечение' },
]

const doctors = [
  { name: 'Иванова Анна Сергеевна', specialty: 'Кардиолог', exp: '15 лет', image: '/images/clinic/doctor1.jpg' },
  { name: 'Петров Дмитрий Алексеевич', specialty: 'Невролог', exp: '12 лет', image: '/images/clinic/doctor2.jpg' },
  { name: 'Сидорова Елена Викторовна', specialty: 'Офтальмолог', exp: '10 лет', image: '/images/clinic/doctor3.jpg' },
  { name: 'Козлов Михаил Игоревич', specialty: 'Ортопед', exp: '18 лет', image: '/images/clinic/doctor4.jpg' },
]

const features = [
  { icon: Shield, title: 'Современное оборудование', desc: 'MRI, CT, УЗИ экспертного класса' },
  { icon: Award, title: 'Опытные врачи', desc: 'Врачи высшей категории' },
  { icon: Clock, title: 'Удобный график', desc: 'Работаем без выходных' },
]

export default function ClinicHome() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-white -mt-20">
        <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
          <img 
            src="/images/clinic/hero.jpg" 
            alt="Clinic" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="max-w-xl"
          >
            <span className="text-teal-600 text-sm tracking-wider font-medium">
              Частная клиника
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light mt-4 leading-tight">
              Забота о вашем
              <br />
              <span className="font-medium text-teal-600">здоровье</span>
            </h1>
            <p className="text-stone-600 mt-6 text-lg leading-relaxed">
              Современная диагностика, опытные врачи и индивидуальный подход к каждому пациенту
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link 
                href="/contact"
                className="px-8 py-4 bg-teal-600 text-white hover:bg-teal-700 transition-colors rounded-full"
              >
                Записаться на приём
              </Link>
              <Link 
                href="/services"
                className="px-8 py-4 border border-teal-600 text-teal-600 hover:bg-teal-50 transition-colors rounded-full"
              >
                Наши услуги
              </Link>
            </div>

            <div className="flex gap-8 mt-12">
              <div>
                <div className="text-3xl font-light text-teal-600">15+</div>
                <div className="text-sm text-stone-500 mt-1">лет опыта</div>
              </div>
              <div>
                <div className="text-3xl font-light text-teal-600">50+</div>
                <div className="text-sm text-stone-500 mt-1">врачей</div>
              </div>
              <div>
                <div className="text-3xl font-light text-teal-600">30k+</div>
                <div className="text-sm text-stone-500 mt-1">пациентов</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <feature.icon className="w-8 h-8 text-teal-200" />
                <div>
                  <h3 className="font-medium">{feature.title}</h3>
                  <p className="text-teal-200 text-sm mt-1">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-teal-600 text-sm tracking-wider font-medium">Услуги</span>
            <h2 className="text-3xl sm:text-4xl font-light mt-4">Направления клиники</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 border border-stone-100 hover:border-teal-200 hover:shadow-lg transition-all cursor-pointer"
              >
                <service.icon className="w-10 h-10 text-teal-500" />
                <h3 className="text-lg font-medium mt-4">{service.title}</h3>
                <p className="text-stone-500 text-sm mt-2">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/services"
              className="px-8 py-4 border border-teal-600 text-teal-600 hover:bg-teal-50 transition-colors rounded-full"
            >
              Все услуги
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-teal-600 text-sm tracking-wider font-medium">Команда</span>
            <h2 className="text-3xl sm:text-4xl font-light mt-4">Наши врачи</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 text-center group"
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-medium mt-4">{doctor.name}</h3>
                <p className="text-teal-600 text-sm mt-1">{doctor.specialty}</p>
                <p className="text-stone-400 text-xs mt-1">Стаж {doctor.exp}</p>
                <Link 
                  href="/contact"
                  className="mt-4 text-sm text-teal-600 hover:text-teal-700 transition-colors inline-block"
                >
                  Записаться →
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/doctors"
              className="px-8 py-4 border border-teal-600 text-teal-600 hover:bg-teal-50 transition-colors rounded-full"
            >
              Все врачи
            </Link>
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
            <h2 className="text-3xl font-light">Запишитесь на приём прямо сейчас</h2>
            <p className="text-teal-100 mt-4">
              Оставьте заявку и мы перезвоним вам в течение 15 минут
            </p>
            <Link 
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-teal-600 hover:bg-teal-50 transition-colors rounded-full mt-8"
            >
              Записаться
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
