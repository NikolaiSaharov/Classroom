import React from 'react'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'
import { Clock, BookOpen, User, Calendar } from 'lucide-react'

const notifications = [
  {
    id: 1,
    type: 'assignment',
    title: 'Новое задание по Алгебре II',
    description: 'Глава 5: Квадратные уравнения - Срок сдачи 15 декабря 2025',
    time: '2 часа назад',
    course: 'Алгебра II',
    teacher: 'Анна Петрова'
  },
  {
    id: 2,
    type: 'assignment',
    title: 'Эссе по Литературе',
    description: 'Анализ "Великого Гэтсби" - Срок сдачи 18 декабря 2025',
    time: '5 часов назад',
    course: 'Литература',
    teacher: 'Мария Сидорова'
  },
  {
    id: 3,
    type: 'assignment',
    title: 'Лабораторный отчет по Физике',
    description: 'Эксперимент 3: Движение и силы - Срок сдачи 20 декабря 2025',
    time: '1 день назад',
    course: 'Физика',
    teacher: 'Елена Иванова'
  },
  {
    id: 4,
    type: 'assignment',
    title: 'Исследовательский проект по Биологии',
    description: 'Презентация по клеточной биологии - Срок сдачи 22 декабря 2025',
    time: '2 дня назад',
    course: 'Биология',
    teacher: 'Александр Козлов'
  }
]

const NotificationCard = ({ notification }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <GlassCard className="p-6 hover:bg-white/5 transition-colors cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="glass rounded-full p-2 flex-shrink-0">
          <BookOpen size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm">{notification.title}</h3>
            <span className="text-xs text-muted flex items-center gap-1">
              <Clock size={12} />
              {notification.time}
            </span>
          </div>
          <p className="text-sm text-muted mb-3">{notification.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs glass rounded-full px-2 py-1">{notification.course}</span>
              <span className="text-xs text-muted flex items-center gap-1">
                <User size={12} />
                {notification.teacher}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted">
              <Calendar size={12} />
              Due: {notification.description.split('Due ')[1]}
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  </motion.div>
)

export default function Recent() {
  return (
    <div className="space-y-6 content-scroll">
      <GlassCard className="flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Недавняя Активность</div>
          <div className="text-muted text-sm">Последние задания и обновления</div>
        </div>
        <div className="text-xs glass rounded-full px-3 py-1">{notifications.length} Обновлений</div>
      </GlassCard>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationCard key={notification.id} notification={notification} />
        ))}
      </div>
    </div>
  )
}
