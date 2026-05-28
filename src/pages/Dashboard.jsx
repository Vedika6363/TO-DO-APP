import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Plus, CheckCircle2, Circle, Trash2, SearchX, LayoutGrid, Edit2 } from 'lucide-react';

export default function Dashboard() {
  const { tasks, addTask, toggleTask, deleteTask, updateTask, searchQuery, updateTasksOrder } = useContext(AppContext);
  const [taskInput, setTaskInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [selectedPriority, setSelectedPriority] = useState('Medium');
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedDate, setSelectedDate] = useState('');

  const categories = ["All", "Work", "Personal", "Studies", "General"];

  const handleAdd = (e) => {
    e.preventDefault();
    if (taskInput.trim()) {
      addTask({
        title: taskInput,
        category: selectedCategory,
        priority: selectedPriority,
        dueDate: selectedDate
      });
      setTaskInput('');
      setSelectedCategory('General');
      setSelectedPriority('Medium');
      setSelectedDate('');
    }
  };

  const handleUpdate = (id, currentTitle) => {
    const newTitle = prompt("Edit your task:", currentTitle);
    if (newTitle && newTitle.trim() !== "") {
      updateTask(id, newTitle);
    }
  };

  const getDeadlineStatus = (dateString, isCompleted) => {
    if (!dateString) return null;

    if (isCompleted) {
      return { text: "Completed", isToday: false, isOverdue: false, isDone: true };
    }
    
    const today = new Date();
    const todayYear = today.getFullYear();
    const todayMonth = today.getMonth();
    const todayDate = today.getDate();

    const [year, month, day] = dateString.split(/[-\/]/).map(Number);
    
    const deadlineYear = year;
    const deadlineMonth = month - 1;
    const deadlineDay = day;

    const targetDateObj = new Date(deadlineYear, deadlineMonth, deadlineDay);
    const formattedDate = targetDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const isSameDay = todayYear === deadlineYear && todayMonth === deadlineMonth && todayDate === deadlineDay;
    const isPastDue = new Date(todayYear, todayMonth, todayDate) > new Date(deadlineYear, deadlineMonth, deadlineDay);

    if (isSameDay) {
      return { text: `Due Today (${formattedDate})`, isToday: true, isOverdue: false };
    }
    if (isPastDue) {
      return { text: `Overdue (${formattedDate})`, isToday: false, isOverdue: true };
    }
    
    return { text: `Due ${formattedDate}`, isToday: false, isOverdue: false };
  };

  const CATEGORY_STYLES = {
    Work: "bg-purple-50 text-purple-600 border border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-900/50",
    Personal: "bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50",
    Studies: "bg-blue-50 text-blue-600 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/50",
    General: "bg-slate-100 text-slate-600 border border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
  };

  const PRIORITY_STYLES = {
    High: "bg-rose-50 text-rose-600 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/50",
    Medium: "bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50",
    Low: "bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-800 dark:text-slate-400"
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeFilter === "All" || task.category === activeFilter;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] flex flex-col transition-colors duration-300">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        
        {/* Workspace Title Section */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Workspace</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Manage your goals and daily progress.</p>
        </div>

        {/* Interactive Category Pill Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 whitespace-nowrap ${
                activeFilter === cat
                  ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <form 
          onSubmit={handleAdd} 
          className="bg-white dark:bg-slate-900/50 p-2 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 backdrop-blur-sm transition-all focus-within:ring-2 ring-emerald-500/20"
        >
          <input 
            type="text" 
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-grow p-3 px-4 outline-none bg-transparent text-slate-700 dark:text-slate-100 placeholder:text-slate-400"
          />
          
          {/* Dropdown Selectors Container */}
          <div className="flex items-center gap-2 px-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-750 transition-all"
            >
              <option value="General">General</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Studies">Studies</option>
            </select>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-750 transition-all"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-750 transition-all focus:text-slate-700 dark:focus:text-slate-200"
          />

          <button 
            type="submit" 
            className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white p-3 rounded-xl font-bold px-6 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={20} /> <span className="hidden sm:inline">Add Task</span>
          </button>
        </form>

        {/* Task List Container converted to an interactive Reorder Group */}
        <Reorder.Group
          axis="y"
          values={filteredTasks}
          onReorder={updateTasksOrder}
          className="grid grid-cols-1 gap-3 cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode='popLayout'>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <Reorder.Item
                  key={task.id}
                  value={task}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  whileDrag={{ 
                    scale: 1.015, 
                    boxShadow: "0px 15px 25px -5px rgba(0, 0, 0, 0.05), 0px 10px 10px -5px rgba(0, 0, 0, 0.03)" 
                  }}
                  className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2 group hover:border-emerald-500/50 transition-colors shadow-sm select-none"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button onClick={() => toggleTask(task.id)} className="transition-transform active:scale-90">
                        {task.completed ? (
                          <CheckCircle2 className="text-emerald-500" size={22} />
                        ) : (
                          <Circle className="text-slate-300 dark:text-slate-700 group-hover:text-emerald-500/50" size={22} />
                        )}
                      </button>
                      <span className={`font-medium transition-all ${task.completed ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                        {task.title}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleUpdate(task.id, task.title)} className="text-slate-300 dark:text-slate-700 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all p-1">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteTask(task.id)} className="text-slate-300 dark:text-slate-700 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Metadata Badges */}
                  <div className="flex items-center gap-2 ml-10">
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${CATEGORY_STYLES[task.category] || CATEGORY_STYLES.General}`}>
                      {task.category || 'General'}
                    </span>

                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium}`}>
                      {task.priority || 'Medium'}
                    </span>

                    {task.dueDate && (() => {
                      const status = getDeadlineStatus(task.dueDate, task.completed);
                      let statusStyle = "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
                     
                      if (status.isDone) {
                        statusStyle = "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400 line-none opacity-75";
                      } else if (status.isOverdue) {
                        statusStyle = "bg-rose-500/10 text-rose-500 border-rose-500/25 dark:bg-rose-500/20 animate-pulse font-semibold";
                      } else if (status.isToday) {
                        statusStyle = "bg-amber-500/10 text-amber-600 border-amber-500/25 dark:bg-amber-500/20 dark:text-amber-400 font-semibold";
                      }

                      return (
                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md flex items-center gap-1 border ${statusStyle}`}>
                          <span className={`w-1 h-1 rounded-full ${status.isDone ? 'bg-emerald-500' : status.isOverdue ? 'bg-rose-500' : status.isToday ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
                          {status.text}
                        </span>
                      );
                    })()}
                  </div>
                </Reorder.Item>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-white dark:bg-slate-900/30 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800"
              >
                {searchQuery || activeFilter !== "All" ? (
                  <>
                    <SearchX size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                    <p className="text-slate-500 dark:text-slate-400 font-medium">No tasks found matching your criteria</p>
                  </>
                ) : (
                  <>
                    <LayoutGrid size={48} className="mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Your workspace is empty. Add a task to begin!</p>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </Reorder.Group>
      </main>

      <Footer />
    </div>
  );
}