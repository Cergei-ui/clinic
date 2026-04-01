'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const allDoctors = [
  { name: 'Иванова Анна Сергеевна', specialty: 'Кардиолог', exp: '15 лет', education: 'МГМУ им. Сеченова', image: '/images/clinic/doctor1.jpg' },
  { name: 'Петров Дмитрий Алексеевич', specialty: 'Невролог', exp: '12 лет', education: 'РНИМУ им. Пирогова', image: '/images/clinic/doctor2.jpg' },
  { name: 'Сидорова Елена Викторовна', specialty: 'Офтальмолог', exp: '10 лет', education: 'МГМУ им. Сеченова', image: '/images/clinic/doctor3.jpg' },
  { name: 'Козлов Михаил Игоревич', specialty: 'Ортопед', exp: '18 лет', education: 'РНИМУ им. Пирогова', image: '/images/clinic/doctor4.jpg' },
  { name: 'Николаева Ольга Андреевна', specialty: 'Педиатр', exp: '14 лет', education: 'СПбГМУ им. Павлова', image: '/images/clinic/doctor1.jpg' },
  { name: 'Смирнов Алексей Владимирович', specialty: 'Терапевт', exp: '20 лет', education: 'МГМУ им. Сеченова', image: '/images/clinic/doctor2.jpg' },
  { name: 'Кузнецова Мария Ивановна', specialty: 'Гастроэнтеролог', exp: '11 лет', education: 'РНИМУ им. Пирогова', image: '/images/clinic/doctor3.jpg' },
  { name: 'Волков Сергей Петрович', specialty: 'Уролог', exp: '16 лет', education: 'МГМУ им. Сеченова', image: '/images/clinic/doctor4.jpg' },
]

const specialties = ['Все', 'Кардиолог', 'Невролог', 'Офтальмолог', 'Ортопед', 'Педиатр', 'Терапевт']

export default function ClinicDoctors() {
  const [activeSpecialty, setActiveSpecialty] = useState('Все')

  const filteredDoctors = activeSpecialty === 'Все' 
    ? allDoctors 
    : allDoctors.filter(doc => doc.specialty === activeSpecialty)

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
            <span className="text-teal-600 text-sm tracking-wider font-medium">Команда</span>
            <h1 className="text-5xl sm:text-6xl font-light mt-4">Наши врачи</h1>
            <p className="text-lg text-stone-600 mt-6 leading-relaxed">
              Профессионалы с многолетним опытом, которые поставят диагноз быстро и назначат эффективное лечение
            </p>
          </motion.div>
        </div>
      </section>

      {/* Specialties Filter */}
      <section className="py-8 border-b border-stone-200 sticky top-20 bg-white/95 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setActiveSpecialty(spec)}
                className={`px-6 py-2 text-sm whitespace-nowrap rounded-full transition-colors ${
                  activeSpecialty === spec ? 'bg-teal-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-stone-500">Врачи данной специальности не найдены</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredDoctors.map((doctor, i) => (
                <motion.div
                  key={doctor.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.1 }}
                  className="bg-white p-6 text-center border border-stone-100 hover:shadow-lg transition-all group"
                >
                  <div className="w-40 h-40 mx-auto rounded-full overflow-hidden">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-medium mt-6">{doctor.name}</h3>
                  <p className="text-teal-600 text-sm mt-1">{doctor.specialty}</p>
                  <p className="text-stone-400 text-xs mt-1">Стаж {doctor.exp}</p>
                  <p className="text-stone-500 text-xs mt-2">{doctor.education}</p>
                  <Link 
                    href="/contact"
                    className="mt-4 inline-block px-6 py-2 bg-teal-600 text-white text-sm rounded-full hover:bg-teal-700 transition-colors"
                  >
                    Записаться
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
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
            <h2 className="text-3xl font-light">Не можете выбрать врача?</h2>
            <p className="text-teal-100 mt-4">
              Позвоните нам, и мы поможем подобрать специалиста
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a 
                href="tel:+74951234567"
                className="px-8 py-4 bg-white text-teal-600 hover:bg-teal-50 transition-colors rounded-full"
              >
                +7 (495) 123-45-67
              </a>
              <Link 
                href="/contact"
                className="px-8 py-4 border border-white hover:bg-white/10 transition-colors rounded-full"
              >
                Оставить заявку
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
