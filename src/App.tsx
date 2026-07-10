import { Header } from './components/header';
import { NewTask } from './components/new-task';
import { ListNoTasks } from './components/list';

export default function App() {
  return (
    <div className=' min-h-dvh w-full bg-gray-600
     font-inter text-white'>
      <Header />
      <NewTask />
      <ListNoTasks />
    </div>
  )
}