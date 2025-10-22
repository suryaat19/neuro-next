import { NotepadTextDashed } from 'lucide-react';
import { DrawingCanvas } from './components/DrawCanvas';

export default function Home() {
  return (
    <div className="w-full min-h-screen dark:bg-gray-900 relative isolate overflow-hidden">
      
      <div aria-hidden="true" className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-amber-400 to-orange-400 opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
        />
      </div>
      <div
        aria-hidden="true" className="absolute inset-x-0 bottom-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-bottom-80">
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%+11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 scale-x-[-1] bg-linear-to-tr from-amber-400 to-orange-400 opacity-30 sm:left-[calc(50%+30rem)] sm:w-288.75"
        />
      </div>
      <div className="flex items-center gap-1 font-mono text-2xl font-bold pl-4 pt-4">
        <NotepadTextDashed className="inline-block h-6 w-6"strokeWidth={2.5}/>
        <span className="md:pt-1">NeuroNext</span>
      </div>
      <div className='flex flex-col items-center justify-center mt-1 px-4 gap-1'>
        <span className='font-sans text-5xl font-bold text-center'>Turn your scribbles into text instantly.</span>
        <span className='font-sans text-xl text-center'>A deep learning project with Next.js.</span>
      </div>
      <div className='flex flex-col items-center justify-center min-h-[80vh] px-4'>
        <DrawingCanvas />
      </div>
    </div>
  );
}