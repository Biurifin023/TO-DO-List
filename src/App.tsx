import { Header } from './components/header';
import { NewTask } from './components/new-task';
import { TaskList } from './components/task-list';
import { ListTasks } from './components/list-tasks';
import { ItemRemoved } from './components/item-removed';

export default function App() {
  return (
    <div className=' min-h-dvh w-full bg-gray-600
     font-inter text-white'>
      <Header />
      <NewTask />
      <TaskList/>
      <ListTasks />
      <ItemRemoved />
    </div>
  )
}