import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 1. REHYDRATE USER: Check session immediately on load
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('active_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 2. REHYDRATE TASKS: Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('my_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('my_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handle Dark Mode Class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // --- AUTH LOGIC ---

  const signup = (userData) => {
    const newList = [...registeredUsers, userData];
    setRegisteredUsers(newList);
    localStorage.setItem('users', JSON.stringify(newList));
    setUser(userData);
    localStorage.setItem('active_user', JSON.stringify(userData));
  };

  const login = (email, password) => {
    const found = registeredUsers.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('active_user', JSON.stringify(found));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('active_user');
  };

  // --- TASK LOGIC (CRUD) ---
  const addTask = (taskObj) => {
    const newTask = {
      id: Date.now(),
      title: taskObj.title,
      category: taskObj.category || 'General',   
      priority: taskObj.priority || 'Medium',   
      dueDate: taskObj.dueDate || null,
      completed: false
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

 const updateTasksOrder = (newFilteredOrder) => {
  if (newFilteredOrder.length === tasks.length) {
    setTasks(newFilteredOrder);
    return;
  }

  const targetIds = newFilteredOrder.map(t => t.id);
  let filterIndex = 0;

  const fullyMergedArray = tasks.map((task) => {
    if (targetIds.includes(task.id)) {
      const replacementItem = newFilteredOrder[filterIndex];
      filterIndex++;
      return replacementItem;
    }
    return task;
  });

  setTasks(fullyMergedArray);
};

  const updateTask = (id, newTitle) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <AppContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      tasks, 
      addTask, 
      toggleTask, 
      updateTask, 
      deleteTask,
      darkMode,
      toggleDarkMode,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};