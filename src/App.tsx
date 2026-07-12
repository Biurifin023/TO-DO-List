import { useState, useEffect } from 'react';

import { Header } from './components/header';
import { NewTask } from './components/new-task';
import { TaskList } from './components/task-list';
import { ListTasks } from './components/list-tasks';
import { ItemRemoved } from './components/item-removed';

export default function App() {
  type Task ={
    id: string;
    title: string;
    completed: boolean;
  }
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  })
  const [ShowItemRemoved, setShowItemRemoved] = useState(false)


  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function handleAddTask(title: string) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    };
  
    setTasks([...tasks, newTask]);
  }
  
  function handleToggleTask(id: string) {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function handleRemoveTask(id: string) {
    setTasks(tasks.filter(task => task.id !== id))
    setShowItemRemoved(true)
  }

  function handleEditTask(id: string, title: string) {
    const newTitle = title.trim()
  
    if (newTitle === '') {
      return  // não deixa salvar texto vazio
    }
  
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    )
  }

  return (

    <div className=' min-h-dvh w-full bg-gray-600
     font-inter text-white'>
      <Header />
      <NewTask onAddTask={handleAddTask} />
      <TaskList tasks={tasks} />
      <ListTasks 
      tasks={tasks} 
      onToggleTask={handleToggleTask}
      onRemoveTask={handleRemoveTask}
      onEditTask={handleEditTask} />
      {ShowItemRemoved && <ItemRemoved 
      onDismiss={() => setShowItemRemoved(false)}/>}
    </div>
    
  )
}