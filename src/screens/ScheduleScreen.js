import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';

const ScheduleScreen = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', time: '', category: 'work' });
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Morning Workout', time: '07:00', category: 'fitness', completed: true },
    { id: 2, title: 'Team Meeting', time: '09:30', category: 'work', completed: false },
    { id: 3, title: 'Lunch Break', time: '12:30', category: 'personal', completed: false },
    { id: 4, title: 'Project Review', time: '15:00', category: 'work', completed: false },
    { id: 5, title: 'Grocery Shopping', time: '18:00', category: 'personal', completed: false },
  ]);

  const SimpleIcon = ({ emoji, size = 24 }) => (
    <Text style={[styles.iconEmoji, { fontSize: size }]}>{emoji}</Text>
  );

  const categoryIcons = {
    work: '💼',
    fitness: '💪',
    personal: '👤',
    health: '❤️',
    food: '🍽️'
  };

  const categoryColors = {
    work: '#3b82f6',
    fitness: '#10b981',
    personal: '#f59e0b',
    health: '#ef4444',
    food: '#8b5cf6'
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const getWeekDates = () => {
    const today = new Date();
    const currentDay = today.getDay();
    const diff = today.getDate() - currentDay;
    const week = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today.setDate(diff + i));
      week.push(new Date(date));
    }
    return week;
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.title && newTask.time) {
      setTasks([...tasks, {
        id: Date.now(),
        title: newTask.title,
        time: newTask.time,
        category: newTask.category,
        completed: false
      }]);
      setNewTask({ title: '', time: '', category: 'work' });
      setShowAddModal(false);
    }
  };

  const TaskCard = ({ task }) => (
    <TouchableOpacity 
      style={[
        styles.taskCard, 
        task.completed && styles.completedTask
      ]} 
      onPress={() => toggleTask(task.id)}
    >
      <View style={styles.taskContent}>
        <View style={styles.taskLeft}>
          <View style={[
            styles.categoryDot, 
            { backgroundColor: categoryColors[task.category] }
          ]} />
          <View style={styles.taskInfo}>
            <Text style={[
              styles.taskTitle, 
              task.completed && styles.completedTaskText
            ]}>
              {task.title}
            </Text>
            <View style={styles.taskMeta}>
              <SimpleIcon emoji={categoryIcons[task.category]} size={14} />
              <Text style={styles.taskTime}>{task.time}</Text>
            </View>
          </View>
        </View>
        <View style={styles.taskRight}>
          <View style={[
            styles.checkbox,
            task.completed && styles.checkedBox
          ]}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const WeekCalendar = () => (
    <View style={styles.weekCalendar}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {getWeekDates().map((date, index) => {
          const isToday = date.toDateString() === new Date().toDateString();
          const isSelected = date.toDateString() === selectedDate.toDateString();
          
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.dateCard,
                isSelected && styles.selectedDateCard,
                isToday && styles.todayCard
              ]}
              onPress={() => setSelectedDate(date)}
            >
              <Text style={[
                styles.dayText,
                isSelected && styles.selectedDateText
              ]}>
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </Text>
              <Text style={[
                styles.dateText,
                isSelected && styles.selectedDateText
              ]}>
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  const StatCard = ({ title, value, icon, color = '#f97316' }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <SimpleIcon emoji={icon} size={24} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionRate = Math.round((completedTasks / totalTasks) * 100);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Schedule</Text>
          <Text style={styles.date}>{formatDate(selectedDate)}</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard 
            title="Completed" 
            value={completedTasks} 
            icon="✅" 
            color="#10b981" 
          />
          <StatCard 
            title="Remaining" 
            value={totalTasks - completedTasks} 
            icon="⏰" 
            color="#f59e0b" 
          />
          <StatCard 
            title="Progress" 
            value={`${completionRate}%`} 
            icon="📊" 
            color="#3b82f6" 
          />
        </View>

        {/* Week Calendar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <WeekCalendar />
        </View>

        {/* Today's Tasks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <Text style={styles.taskCount}>{totalTasks} tasks</Text>
          </View>
          
          <View style={styles.tasksList}>
            {tasks
              .sort((a, b) => a.time.localeCompare(b.time))
              .map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction}>
              <SimpleIcon emoji="💼" size={24} />
              <Text style={styles.quickActionText}>Add Work Task</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <SimpleIcon emoji="💪" size={24} />
              <Text style={styles.quickActionText}>Schedule Workout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Task</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <TextInput
              style={styles.input}
              placeholder="Task title"
              value={newTask.title}
              onChangeText={(text) => setNewTask({...newTask, title: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Time (e.g., 14:30)"
              value={newTask.time}
              onChangeText={(text) => setNewTask({...newTask, time: text})}
            />
            
            <View style={styles.categorySelector}>
              {Object.entries(categoryIcons).map(([category, icon]) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryOption,
                    newTask.category === category && styles.selectedCategory
                  ]}
                  onPress={() => setNewTask({...newTask, category})}
                >
                  <SimpleIcon emoji={icon} size={20} />
                  <Text style={styles.categoryText}>{category}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <TouchableOpacity style={styles.addTaskButton} onPress={addTask}>
              <Text style={styles.addTaskButtonText}>Add Task</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 16,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#6b7280',
  },
  addButton: {
    width: 48,
    height: 48,
    backgroundColor: '#f97316',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  taskCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  weekCalendar: {
    marginTop: 16,
  },
  dateCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  selectedDateCard: {
    backgroundColor: '#f97316',
  },
  todayCard: {
    borderWidth: 2,
    borderColor: '#f97316',
  },
  dayText: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  selectedDateText: {
    color: 'white',
  },
  tasksList: {
    gap: 12,
  },
  taskCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
  },
  completedTask: {
    backgroundColor: '#f0fdf4',
    opacity: 0.8,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  completedTaskText: {
    textDecorationLine: 'line-through',
    color: '#6b7280',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  taskTime: {
    fontSize: 14,
    color: '#6b7280',
  },
  taskRight: {
    marginLeft: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  checkmark: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  quickAction: {
    flex: 1,
    backgroundColor: '#fef3e2',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: 14,
    color: '#ea580c',
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  iconEmoji: {
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeButton: {
    fontSize: 20,
    color: '#6b7280',
    padding: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
  },
  categorySelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    padding: 12,
    gap: 6,
  },
  selectedCategory: {
    backgroundColor: '#fef3e2',
    borderWidth: 2,
    borderColor: '#f97316',
  },
  categoryText: {
    fontSize: 14,
    color: '#374151',
    textTransform: 'capitalize',
  },
  addTaskButton: {
    backgroundColor: '#f97316',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  addTaskButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ScheduleScreen;