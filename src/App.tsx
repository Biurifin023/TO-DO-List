import { Header } from './components/header';
import { NewTask } from './components/new-task';

export default function App() {
  return (
    <div className=' min-h-dvh w-full bg-gray-900/90
     font-inter text-white'>
      <Header />
      <NewTask />
    </div>
  )
}