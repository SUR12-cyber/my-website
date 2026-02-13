import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import clsx from 'clsx';
import EventCard from '../components/EventCard';
import PageTransition from '../components/PageTransition';

const events = [
  {
    id: 1,
    title: 'AI & Machine Learning Workshop',
    society: 'Coding Society',
    date: 'Feb 18, 2026',
    time: '10:00 AM - 4:00 PM',
    location: 'Tech Auditorium, Block A',
    capacity: 150,
    registered: 132,
    status: 'upcoming' as const,
  },
  {
    id: 2,
    title: 'Inter-College Hackathon 2026',
    society: 'Robotics Club',
    date: 'Mar 01, 2026',
    time: '9:00 AM - 9:00 PM',
    location: 'Innovation Hub',
    capacity: 200,
    registered: 178,
    status: 'upcoming' as const,
  },
  {
    id: 3,
    title: 'Live Music Night',
    society: 'Music Band',
    date: 'Feb 14, 2026',
    time: '6:00 PM - 10:00 PM',
    location: 'Open Air Theatre',
    capacity: 300,
    registered: 300,
    status: 'ongoing' as const,
  },
  {
    id: 4,
    title: 'Photography Exhibition',
    society: 'Photography Society',
    date: 'Feb 10, 2026',
    time: '11:00 AM - 5:00 PM',
    location: 'Art Gallery, Block C',
    capacity: 100,
    registered: 100,
    status: 'completed' as const,
  },
  {
    id: 5,
    title: 'Startup Pitch Competition',
    society: 'Entrepreneurship Cell',
    date: 'Feb 25, 2026',
    time: '2:00 PM - 6:00 PM',
    location: 'Business School Auditorium',
    capacity: 80,
    registered: 45,
    status: 'upcoming' as const,
  },
  {
    id: 6,
    title: 'Debate Championship Finals',
    society: 'Debate Society',
    date: 'Feb 20, 2026',
    time: '3:00 PM - 7:00 PM',
    location: 'Conference Hall',
    capacity: 120,
    registered: 88,
    status: 'upcoming' as const,
  },
  {
    id: 7,
    title: 'Football Tournament Semifinals',
    society: 'Football Club',
    date: 'Feb 13, 2026',
    time: '4:00 PM - 7:00 PM',
    location: 'Main Ground',
    capacity: 500,
    registered: 420,
    status: 'ongoing' as const,
  },
  {
    id: 8,
    title: 'Chess Masters Invitational',
    society: 'Chess Club',
    date: 'Feb 08, 2026',
    time: '10:00 AM - 3:00 PM',
    location: 'Recreation Center',
    capacity: 32,
    registered: 32,
    status: 'completed' as const,
  },
];

const statusFilters = ['All', 'Upcoming', 'Ongoing', 'Completed'];

export default function Events() {
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredEvents = events.filter((event) => {
    if (selectedStatus === 'All') return true;
    return event.status === selectedStatus.toLowerCase();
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
            Upcoming <span className="text-gradient">Events</span>
          </motion.h1>
          <motion.p
            className="text-gray-500 dark:text-gray-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Don&apos;t miss out! Register for exciting events across all societies.
          </motion.p>
        </div>

        {/* Status Filters */}
        <motion.div
          className="flex items-center gap-2 flex-wrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Filter className="w-4 h-4 text-gray-400" />
          {statusFilters.map((status) => (
            <motion.button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={clsx(
                'px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300',
                selectedStatus === status
                  ? 'bg-gradient-neon text-white shadow-neon-glow'
                  : 'glass text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {status}
            </motion.button>
          ))}
        </motion.div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              <EventCard {...event} />
            </motion.div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-lg text-gray-500 dark:text-gray-400">
              No events found for the selected filter.
            </p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
