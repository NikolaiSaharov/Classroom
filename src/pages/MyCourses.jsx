import React from 'react'
import { useNavigate } from 'react-router-dom'
import CourseCard from '../components/CourseCard'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'

const sample = [
  { id: 1, title: 'Алгебра II', teacher: 'Анна Петрова', color: 'linear-gradient(135deg,#1b8,#0af)' },
  { id: 2, title: 'Всемирная История', teacher: 'Дмитрий Соколов', color: 'linear-gradient(135deg,#a0f,#f59)' },
  { id: 3, title: 'Физика', teacher: 'Елена Иванова', color: 'linear-gradient(135deg,#0aa,#0f8)' },
  { id: 4, title: 'Литература', teacher: 'Мария Сидорова', color: 'linear-gradient(135deg,#f70,#f39)' },
  { id: 5, title: 'Биология', teacher: 'Александр Козлов', color: 'linear-gradient(135deg,#6cf,#49f)' },
  { id: 6, title: 'Искусство и Дизайн', teacher: 'Ольга Морозова', color: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
]

export default function MyCourses() {
  const navigate = useNavigate()

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`)
  }

  return (
    <div className="space-y-6 content-scroll">
      <GlassCard className="flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Мои Курсы</div>
          <div className="text-muted text-sm">Все ваши записанные классы</div>
        </div>
        <div className="text-xs glass rounded-full px-3 py-1">6 Курсов</div>
      </GlassCard>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {sample.map((c, i) => (
          <motion.div 
            key={i} 
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="h-48 flex w-full"
          >
            <CourseCard {...c} onClick={() => handleCourseClick(c.id)} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
