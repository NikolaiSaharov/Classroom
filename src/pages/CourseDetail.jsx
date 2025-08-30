import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import AssignmentCard from '../components/AssignmentCard'
import CreateAssignmentModal from '../components/CreateAssignmentModal'
import EditAssignmentModal from '../components/EditAssignmentModal'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, 
  Rss, 
  Users, 
  Calendar, 
  Clock, 
  User, 
  MessageCircle,
  FileText,
  Image,
  Video,
  ArrowLeft,
  Plus,
  Edit
} from 'lucide-react'
import { useAssignments } from '../hooks/useAssignments'

const courses = {
  1: { title: 'Алгебра II', teacher: 'Анна Петрова', color: 'linear-gradient(135deg,#1b8,#0af)' },
  2: { title: 'Всемирная История', teacher: 'Дмитрий Соколов', color: 'linear-gradient(135deg,#a0f,#f59)' },
  3: { title: 'Физика', teacher: 'Елена Иванова', color: 'linear-gradient(135deg,#0aa,#0f8)' },
  4: { title: 'Литература', teacher: 'Мария Сидорова', color: 'linear-gradient(135deg,#f70,#f39)' },
  5: { title: 'Биология', teacher: 'Александр Козлов', color: 'linear-gradient(135deg,#6cf,#49f)' },
  6: { title: 'Искусство и Дизайн', teacher: 'Ольга Морозова', color: 'linear-gradient(135deg,#8b5cf6,#ec4899)' }
}

const courseAssignments = {
  1: [ // Алгебра II
    {
      id: 1,
      title: 'Глава 5: Квадратные уравнения',
      description: 'Выполните упражнения 1-20 из учебника. Покажите все решения и отправьте ваши ответы.',
      dueDate: '2025-12-15',
      completed: false,
      progress: 25,
      grade: null,
      maxGrade: 5
    },
    {
      id: 2,
      title: 'Подготовка к экзамену',
      description: 'Повторите главы 1-4 и выполните практические задачи. Экзамен будет охватывать весь материал.',
      dueDate: '2025-12-18',
      completed: true,
      progress: 100,
      grade: 5,
      maxGrade: 5
    },
    {
      id: 3,
      title: 'Групповой проект: Применение в реальном мире',
      description: 'Работайте с группой, чтобы найти реальные применения квадратных уравнений. Представьте ваши находки.',
      dueDate: '2025-12-22',
      completed: false,
      progress: 60,
      grade: null,
      maxGrade: 5
    }
  ],
  2: [ // Всемирная История
    {
      id: 1,
      title: 'Эссе: Революции XVIII века',
      description: 'Напишите сравнительный анализ Французской и Американской революций. Минимум 1500 слов.',
      dueDate: '2025-12-16',
      completed: false,
      progress: 40,
      grade: 4,
      maxGrade: 5
    },
    {
      id: 2,
      title: 'Презентация: Империи XIX века',
      description: 'Подготовьте презентацию о Британской империи и её влиянии на современный мир.',
      dueDate: '2025-12-19',
      completed: false,
      progress: 80,
      grade: null,
      maxGrade: 5
    },
    {
      id: 3,
      title: 'Исследовательская работа: Холодная война',
      description: 'Исследуйте ключевые события Холодной войны и их влияние на современную геополитику.',
      dueDate: '2025-12-25',
      completed: false,
      progress: 15,
      grade: null,
      maxGrade: 5
    }
  ],
  3: [ // Физика
    {
      id: 1,
      title: 'Лабораторная работа: Механика',
      description: 'Проведите эксперимент по изучению движения тел под действием силы тяжести.',
      dueDate: '2025-12-14',
      completed: true,
      progress: 100,
      grade: 5,
      maxGrade: 5
    },
    {
      id: 2,
      title: 'Расчетная работа: Электричество',
      description: 'Решите задачи по электрическим цепям и закону Ома. Покажите все вычисления.',
      dueDate: '2025-12-17',
      completed: false,
      progress: 70,
      grade: null,
      maxGrade: 5
    },
    {
      id: 3,
      title: 'Проект: Создание простого двигателя',
      description: 'Создайте модель простого электродвигателя и объясните принцип его работы.',
      dueDate: '2025-12-23',
      completed: false,
      progress: 30,
      grade: null,
      maxGrade: 5
    }
  ],
  4: [ // Литература
    {
      id: 1,
      title: 'Анализ "Великого Гэтсби"',
      description: 'Напишите анализ главных тем и символов в романе Ф. Скотта Фицджеральда.',
      dueDate: '2025-12-15',
      completed: false,
      progress: 50
    },
    {
      id: 2,
      title: 'Стихотворение в стиле модернизма',
      description: 'Создайте собственное стихотворение, используя техники модернистской поэзии.',
      dueDate: '2025-12-20',
      completed: false,
      progress: 20
    },
    {
      id: 3,
      title: 'Сравнительный анализ произведений',
      description: 'Сравните стили и темы двух авторов XX века по вашему выбору.',
      dueDate: '2025-12-28',
      completed: false,
      progress: 0
    }
  ],
  5: [ // Биология
    {
      id: 1,
      title: 'Лабораторная работа: Клеточная биология',
      description: 'Изучите строение клетки под микроскопом и зарисуйте основные органеллы.',
      dueDate: '2025-12-13',
      completed: true,
      progress: 100
    },
    {
      id: 2,
      title: 'Исследование: Генетика',
      description: 'Проведите исследование наследования признаков на примере гороха.',
      dueDate: '2025-12-18',
      completed: false,
      progress: 65
    },
    {
      id: 3,
      title: 'Презентация: Эволюция',
      description: 'Подготовьте презентацию о теории эволюции и доказательствах естественного отбора.',
      dueDate: '2025-12-24',
      completed: false,
      progress: 45
    }
  ],
  6: [ // Искусство и Дизайн
    {
      id: 1,
      title: 'Рисунок: Перспектива',
      description: 'Создайте рисунок городского пейзажа с использованием линейной перспективы.',
      dueDate: '2025-12-16',
      completed: false,
      progress: 75
    },
    {
      id: 2,
      title: 'Дизайн логотипа',
      description: 'Создайте логотип для вымышленной компании, используя принципы графического дизайна.',
      dueDate: '2025-12-21',
      completed: false,
      progress: 35
    },
    {
      id: 3,
      title: 'Финальный проект: Портфолио',
      description: 'Создайте портфолио ваших лучших работ за семестр с анализом и рефлексией.',
      dueDate: '2025-12-29',
      completed: false,
      progress: 10
    }
  ]
}

const courseStreamPosts = {
  1: [ // Алгебра II
    {
      id: 1,
      author: 'Анна Петрова',
      content: 'Добро пожаловать в новую главу по квадратным уравнениям! Пожалуйста, изучите программу и дайте знать, если у вас есть вопросы.',
      timestamp: '2 часа назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Алексей Смирнов',
      content: 'Я нашел отличное видео, объясняющее квадратную формулу. Посмотрите!',
      timestamp: '4 часа назад',
      type: 'resource',
      attachment: 'https://youtube.com/watch?v=example'
    },
    {
      id: 3,
      author: 'Софья Козлова',
      content: 'Кто хочет создать группу для подготовки к экзамену?',
      timestamp: '1 день назад',
      type: 'discussion'
    }
  ],
  2: [ // Всемирная История
    {
      id: 1,
      author: 'Дмитрий Соколов',
      content: 'Начинаем изучение эпохи Просвещения. Обратите внимание на влияние философов на революционные движения.',
      timestamp: '1 час назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Михаил Волков',
      content: 'Интересная статья о влиянии промышленной революции на современную экономику.',
      timestamp: '3 часа назад',
      type: 'resource',
      attachment: 'https://example.com/article'
    }
  ],
  3: [ // Физика
    {
      id: 1,
      author: 'Елена Иванова',
      content: 'Лабораторная работа по механике перенесена на следующую неделю. Приносите калькуляторы!',
      timestamp: '30 минут назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Дмитрий Новиков',
      content: 'Нашел симулятор электрических цепей для практики. Очень полезно!',
      timestamp: '2 часа назад',
      type: 'resource',
      attachment: 'https://phet.colorado.edu'
    }
  ],
  4: [ // Литература
    {
      id: 1,
      author: 'Мария Сидорова',
      content: 'Начинаем изучение модернизма в литературе. Прочитайте "Улисс" Джойса к следующему занятию.',
      timestamp: '1 час назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Елена Соколова',
      content: 'Поделюсь анализом символики в "Великом Гэтсби". Может быть полезно для эссе.',
      timestamp: '5 часов назад',
      type: 'discussion'
    }
  ],
  5: [ // Биология
    {
      id: 1,
      author: 'Александр Козлов',
      content: 'Экскурсия в лабораторию генетики состоится в пятницу. Записывайтесь!',
      timestamp: '2 часа назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Софья Козлова',
      content: 'Отличное видео о структуре ДНК и процессе репликации.',
      timestamp: '1 день назад',
      type: 'resource',
      attachment: 'https://youtube.com/watch?v=dna'
    }
  ],
  6: [ // Искусство и Дизайн
    {
      id: 1,
      author: 'Ольга Морозова',
      content: 'Выставка студенческих работ состоится в конце месяца. Готовьте ваши лучшие проекты!',
      timestamp: '3 часа назад',
      type: 'announcement'
    },
    {
      id: 2,
      author: 'Алексей Смирнов',
      content: 'Поделюсь техниками цифрового рисования, которые изучал на каникулах.',
      timestamp: '6 часов назад',
      type: 'discussion'
    }
  ]
}

const coursePeople = {
  1: [ // Алгебра II
    { id: 1, name: 'Анна Петрова', role: 'Учитель', avatar: '👩‍🏫' },
    { id: 2, name: 'Алексей Смирнов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 3, name: 'Софья Козлова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 4, name: 'Михаил Волков', role: 'Студент', avatar: '👨‍🎓' },
    { id: 5, name: 'Елена Соколова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 6, name: 'Дмитрий Новиков', role: 'Студент', avatar: '👨‍🎓' }
  ],
  2: [ // Всемирная История
    { id: 1, name: 'Дмитрий Соколов', role: 'Учитель', avatar: '👨‍🏫' },
    { id: 2, name: 'Анна Кузнецова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 3, name: 'Игорь Петров', role: 'Студент', avatar: '👨‍🎓' },
    { id: 4, name: 'Мария Иванова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 5, name: 'Сергей Смирнов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 6, name: 'Ольга Васильева', role: 'Студент', avatar: '👩‍🎓' }
  ],
  3: [ // Физика
    { id: 1, name: 'Елена Иванова', role: 'Учитель', avatar: '👩‍🏫' },
    { id: 2, name: 'Андрей Козлов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 3, name: 'Наталья Морозова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 4, name: 'Павел Соколов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 5, name: 'Екатерина Новикова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 6, name: 'Артем Волков', role: 'Студент', avatar: '👨‍🎓' }
  ],
  4: [ // Литература
    { id: 1, name: 'Мария Сидорова', role: 'Учитель', avatar: '👩‍🏫' },
    { id: 2, name: 'Денис Кузнецов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 3, name: 'Алина Петрова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 4, name: 'Максим Иванов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 5, name: 'Виктория Смирнова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 6, name: 'Роман Козлов', role: 'Студент', avatar: '👨‍🎓' }
  ],
  5: [ // Биология
    { id: 1, name: 'Александр Козлов', role: 'Учитель', avatar: '👨‍🏫' },
    { id: 2, name: 'Юлия Морозова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 3, name: 'Антон Соколов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 4, name: 'Татьяна Новикова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 5, name: 'Владимир Волков', role: 'Студент', avatar: '👨‍🎓' },
    { id: 6, name: 'Елена Кузнецова', role: 'Студент', avatar: '👩‍🎓' }
  ],
  6: [ // Искусство и Дизайн
    { id: 1, name: 'Ольга Морозова', role: 'Учитель', avatar: '👩‍🏫' },
    { id: 2, name: 'Артем Смирнов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 3, name: 'Анна Петрова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 4, name: 'Дмитрий Иванов', role: 'Студент', avatar: '👨‍🎓' },
    { id: 5, name: 'Мария Козлова', role: 'Студент', avatar: '👩‍🎓' },
    { id: 6, name: 'Сергей Новиков', role: 'Студент', avatar: '👨‍🎓' }
  ]
}

const TabButton = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-colors ${
      active ? 'glass ring-1 ring-white/20 bg-white/10' : 'hover:bg-white/5'
    }`}
  >
    <Icon size={18} />
    <span className="text-sm">{label}</span>
  </button>
)

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('assignments')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const { assignments, addAssignment, updateAssignment } = useAssignments()
  
  const course = courses[id]
  if (!course) {
    return <div>Course not found</div>
  }

  const handleCreateAssignment = (newAssignment) => {
    // Добавляем информацию о курсе к заданию
    const assignmentWithCourse = {
      ...newAssignment,
      course: course.title,
      teacher: course.teacher
    }
    addAssignment(assignmentWithCourse)
  }

  const handleEditAssignment = (assignment) => {
    setSelectedAssignment(assignment)
    setIsEditModalOpen(true)
  }

  const handleSaveEdit = (updatedAssignment) => {
    updateAssignment(updatedAssignment.id, updatedAssignment)
    setIsEditModalOpen(false)
    setSelectedAssignment(null)
  }

    const renderAssignments = () => {
    // Фильтруем задания для текущего курса
    const courseAssignments = Object.values(assignments).filter(
      assignment => assignment.course === course.title
    )
    
    return (
      <motion.div
        key="assignments"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-6"
      >
        {/* Header with Create Button */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Задания</h3>
            <p className="text-sm text-muted">{courseAssignments.length} заданий</p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="glass rounded-xl px-4 py-2 hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <Plus size={16} />
            Создать задание
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
          {courseAssignments.map((assignment) => (
            <div key={assignment.id} className="relative group">
                             <AssignmentCard
                 {...assignment}
                 course={course.title}
                 teacher={course.teacher}
                 courseId={id}
                 assignmentId={assignment.id}
                 lastModified={assignment.lastModified}
                 onClick={() => navigate(`/course/${id}/assignment/${assignment.id}`)}
               />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleEditAssignment(assignment)
                }}
                className="absolute top-2 right-2 glass rounded-full p-2 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                title="Редактировать задание"
              >
                <Edit size={14} />
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    )
  }

    const renderStream = () => {
    const streamPosts = courseStreamPosts[id] || []
    return (
      <motion.div
        key="stream"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-4"
      >
        {streamPosts.map((post) => (
          <GlassCard key={post.id} className="p-6">
            <div className="flex items-start gap-4">
              <div className="glass rounded-full p-2 flex-shrink-0">
                {post.type === 'announcement' && <MessageCircle size={16} />}
                {post.type === 'resource' && <FileText size={16} />}
                {post.type === 'discussion' && <Users size={16} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-sm">{post.author}</span>
                  <span className="text-xs text-muted">{post.timestamp}</span>
                  <span className={`text-xs glass rounded-full px-2 py-1 ${
                    post.type === 'announcement' ? 'bg-blue-500/20 text-blue-400' :
                    post.type === 'resource' ? 'bg-green-500/20 text-green-400' :
                    'bg-purple-500/20 text-purple-400'
                  }`}>
                    {post.type === 'announcement' ? 'Объявление' :
                     post.type === 'resource' ? 'Ресурс' : 'Обсуждение'}
                  </span>
                </div>
                <p className="text-sm text-muted mb-3">{post.content}</p>
                {post.attachment && (
                  <div className="glass rounded-2xl p-3 text-sm">
                    <a href={post.attachment} className="text-blue-400 hover:underline">
                      📎 Посмотреть вложение
                    </a>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>
    )
  }

  const renderPeople = () => {
    const people = coursePeople[id] || []
    return (
      <motion.div
        key="people"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="space-y-4"
      >
        {people.map((person) => (
          <GlassCard key={person.id} className="p-4 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="text-2xl">{person.avatar}</div>
              <div className="flex-1">
                <div className="font-medium">{person.name}</div>
                <div className="text-sm text-muted">{person.role}</div>
              </div>
              <div className={`text-xs glass rounded-full px-3 py-1 ${
                person.role === 'Учитель' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
              }`}>
                {person.role}
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>
    )
  }

  return (
    <div className="space-y-6 content-scroll">
      {/* Header */}
      <GlassCard className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/my-courses')}
            className="glass rounded-full p-2 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-xl font-semibold">{course.title}</div>
            <div className="text-muted text-sm">Teacher: {course.teacher}</div>
          </div>
        </div>
        <div className="text-xs glass rounded-full px-3 py-1">Active</div>
      </GlassCard>

      {/* Tab Navigation */}
      <div className="flex gap-2">
                 <TabButton
           icon={BookOpen}
           label="Задания"
           active={activeTab === 'assignments'}
           onClick={() => setActiveTab('assignments')}
         />
         <TabButton
           icon={Rss}
           label="Лента"
           active={activeTab === 'stream'}
           onClick={() => setActiveTab('stream')}
         />
         <TabButton
           icon={Users}
           label="Участники"
           active={activeTab === 'people'}
           onClick={() => setActiveTab('people')}
         />
      </div>

             {/* Tab Content */}
       <AnimatePresence mode="wait">
         {activeTab === 'assignments' && renderAssignments()}
         {activeTab === 'stream' && renderStream()}
         {activeTab === 'people' && renderPeople()}
       </AnimatePresence>

               {/* Create Assignment Modal */}
        <CreateAssignmentModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateAssignment}
        />

        {/* Edit Assignment Modal */}
        <EditAssignmentModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedAssignment(null)
          }}
          onSave={handleSaveEdit}
          assignment={selectedAssignment}
        />
     </div>
   )
 }
