

import HomeImage from "./HomeImage";


export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <header className="w-full text-center py-8">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-2">Amna’s Recipe Book</h1>
        <p className="text-lg text-gray-600">Your personal recipe manager</p>
      </header>
      <HomeImage />
    </div>
  );
}
