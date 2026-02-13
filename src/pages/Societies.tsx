import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import clsx from 'clsx';
import SocietyCard from '../components/SocietyCard';
import PageTransition from '../components/PageTransition';

const societies = [
  {
    id: 1,
    name: 'Robotics Club',
    description: 'Building the future with autonomous robots and AI-driven machines. Join us for workshops, competitions, and hackathons.',
    members: 128,
    category: 'Technology',
    color: '#00f5ff',
  },
  {
    id: 2,
    name: 'Photography Society',
    description: 'Capture the world through your lens. Weekly photo walks, editing workshops, and exhibitions await.',
    members: 85,
    category: 'Arts',
    color: '#a855f7',
  },
  {
    id: 3,
    name: 'Debate Society',
    description: 'Sharpen your argumentation skills. Participate in debates, MUNs, and public speaking events.',
    members: 64,
    category: 'Academic',
    color: '#f59e0b',
  },
  {
    id: 4,
    name: 'Football Club',
    description: 'Train, compete, and win! Join our football team for inter-college tournaments and friendly matches.',
    members: 156,
    category: 'Sports',
    color: '#10b981',
  },
  {
    id: 5,
    name: 'Coding Society',
    description: 'From competitive programming to open source projects. Level up your coding skills with us.',
    members: 210,
    category: 'Technology',
    color: '#00f5ff',
  },
  {
    id: 6,
    name: 'Music Band',
    description: 'Jam sessions, live performances, and music production. All genres and skill levels welcome.',
    members: 72,
    category: 'Arts',
    color: '#a855f7',
  },
  {
    id: 7,
    name: 'Entrepreneurship Cell',
    description: 'Turn your ideas into startups. Pitch competitions, mentorship, and networking events.',
    members: 98,
    category: 'Business',
    color: '#ef4444',
  },
  {
    id: 8,
    name: 'Chess Club',
    description: 'Master the game of kings. Weekly tournaments, strategy sessions, and online competitions.',
    members: 45,
    category: 'Sports',
    color: '#10b981',
  },
  {
    id: 9,
    name: 'AI Research Group',
    description: 'Explore machine learning, deep learning, and NLP. Publish papers and build real-world AI projects.',
    members: 67,
    category: 'Technology',
    color: '#00f5ff',
  },
];

const categories = ['All', 'Technology', 'Arts', 'Sports', 'Academic', 'Business'];

export default function Societies() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSocieties = societies.filter((society) => {
    const matchesCategory = selectedCategory === 'All' || society.category === selectedCategory;
    const matchesSearch = society.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      society.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <motion.h1
            className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Explore <span className="text-gradient">Societies</span>
          </motion.h1>
          <motion.p
            className="text-gray-500 dark:text-gray-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Find your community. Join a society that matches your passion.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* Search */}
          <div
            className={clsx(
              'flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-1 max-w-md',
              'backdrop-blur-xl border',
              'bg-white/10 dark:bg-black/15',
              'border-white/20 dark:border-white/10',
              'focus-within:border-neon-cyan/50 focus-within:shadow-neon-cyan',
              'transition-all duration-300'
            )}
          >
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search societies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400 hidden sm:block" />
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={clsx(
                  'px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300',
                  selectedCategory === category
                    ? 'bg-gradient-neon text-white shadow-neon-glow'
                    : 'glass text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Society Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          layout
        >
          {filteredSocieties.map((society, index) => (
            <motion.div
              key={society.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              layout
            >
              <SocietyCard {...society} />
            </motion.div>
          ))}
        </motion.div>

        {filteredSocieties.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-lg text-gray-500 dark:text-gray-400">
              No societies found matching your criteria.
            </p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
