'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Check } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function ClinicContact() {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '' })
  const [showToast, setShowToast] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowToast(true)
    setFormData({ name: '', phone: '', service: '' })
    setTimeout(() => setShowToast(false), 3000)
  }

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
            <span className="text-teal-600 text-sm tracking-wider font-medium">Контакты</span>
            <h1 className="text-5xl sm:text-6xl font-light mt-4">Запишитесь на приём</h1>
            <p className="text-lg text-stone-600 mt-6 leading-relaxed">
              Оставьте заявку и мы перезвоним вам в течение 15 минут
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-light mb-8">Свяжитесь с нами</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 mb-1">Телефон</div>
                    <a href="tel:+74951234567" className="text-lg hover:text-teal-600 transition-colors">
                      +7 (495) 123-45-67
                    </a>
                    <p className="text-stone-400 text-sm mt-1">Круглосуточно</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 mb-1">Email</div>
                    <a href="mailto:info@medica.ru" className="text-lg hover:text-teal-600 transition-colors">
                      info@medica.ru
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 mb-1">Адрес</div>
                    <span className="text-lg">Москва, ул. Медицинская, 25</span>
                    <p className="text-stone-400 text-sm mt-1">М. Тверская, 5 минут пешком</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-500 mb-1">Режим работы</div>
                    <span className="text-lg">Пн-Вс: 8:00-21:00</span>
                    <p className="text-stone-400 text-sm mt-1">Без выходных</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <form onSubmit={handleSubmit} className="bg-stone-50 p-8 rounded-2xl space-y-6">
                <div>
                  <label className="text-sm text-stone-500 mb-2 block">Ваше имя *</label>
                  <input
                    type="text"
                    placeholder="Как к вам обращаться?"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white border border-stone-200 px-4 py-4 text-stone-900 placeholder-stone-400 focus:border-teal-500 focus:outline-none transition-colors rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-stone-500 mb-2 block">Телефон *</label>
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white border border-stone-200 px-4 py-4 text-stone-900 placeholder-stone-400 focus:border-teal-500 focus:outline-none transition-colors rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-stone-500 mb-2 block">Выберите направление</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full bg-white border border-stone-200 px-4 py-4 text-stone-900 focus:border-teal-500 focus:outline-none transition-colors rounded-lg"
                  >
                    <option value="">Выберите направление</option>
                    <option value="cardio">Кардиология</option>
                    <option value="neuro">Неврология</option>
                    <option value="ophthalmo">Офтальмология</option>
                    <option value="ortho">Ортопедия</option>
                    <option value="pedia">Педиатрия</option>
                    <option value="therapy">Терапия</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-4 hover:bg-teal-700 transition-colors font-medium rounded-lg"
                >
                  ЗАПИСАТЬСЯ НА ПРИЁМ
                </button>
              </form>
              
              {/* Toast */}
              {showToast && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-0 left-0 right-0 bg-green-600 text-white p-4 flex items-center justify-center gap-2 rounded-lg"
                >
                  <Check className="w-5 h-5" />
                  Заявка отправлена! Мы перезвоним в течение 15 минут.
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-stone-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-stone-400">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4" />
            <p>Карта загружается...</p>
          </div>
        </div>
      </section>
    </>
  )
}
