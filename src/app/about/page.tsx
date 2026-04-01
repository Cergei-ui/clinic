'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Shield, Clock, Award } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const stats = [
  { value: '15+', label: 'лет работы' },
  { value: '50+', label: 'врачей' },
  { value: '30k+', label: 'пациентов' },
  { value: '4.9', label: 'рейтинг' },
]

const advantages = [
  { title: 'Современное оборудование', desc: 'MRI, CT, УЗИ экспертного класса от ведущих производителей' },
  { title: 'Опытные врачи', desc: 'Врачи высшей категории с многолетним опытом работы' },
  { title: 'Индивидуальный подход', desc: 'Персональные программы обследования и лечения' },
  { title: 'Комфортные условия', desc: 'Уютные кабинеты и отсутствие очередей' },
]

export default function ClinicAbout() {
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
            <span className="text-teal-600 text-sm tracking-wider font-medium">О клинике</span>
            <h1 className="text-5xl sm:text-6xl font-light mt-4">
              Современная медицина
              <br />
              <span className="text-teal-600">с заботой о пациенте</span>
            </h1>
            <p className="text-lg text-stone-600 mt-6 leading-relaxed">
              Клиника МЕДИКА — это современный медицинский центр, где используются передовые 
              технологии диагностики и лечения.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl font-light">{stat.value}</div>
                <div className="text-sm text-teal-200 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-light">Наша миссия</h2>
              <p className="text-stone-600 mt-6 leading-relaxed">
                Мы верим, что качественная медицина должна быть доступной и комфортной. 
                Наша команда опытных врачей гарантирует профессиональный подход к каждому пациенту.
              </p>
              <p className="text-stone-600 mt-4 leading-relaxed">
                Клиника МЕДИКА была основана в 2009 году группой врачей, мечтавших создать 
                место, где пациенты получали бы лучшее лечение в комфортных условиях.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-medium">4.9</div>
                    <div className="text-sm text-stone-500">Рейтинг</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="font-medium">100%</div>
                    <div className="text-sm text-stone-500">Безопасность</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img 
                  src="/images/clinic/interior.jpg" 
                  alt="Clinic interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-lg rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium">Пн-Вс: 8:00-21:00</div>
                    <div className="text-sm text-stone-500">Без выходных</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-light">Почему выбирают нас</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto bg-teal-50 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-stone-500 text-sm mt-2">{item.desc}</p>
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
            <h2 className="text-3xl font-light">Запишитесь на приём</h2>
            <p className="text-teal-100 mt-4">
              Мы готовы помочь вам в любое время
            </p>
            <Link 
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-teal-600 hover:bg-teal-50 transition-colors rounded-full mt-8"
            >
              Связаться с нами
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
