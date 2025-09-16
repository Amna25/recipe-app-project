export default function HomeImage() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <img src="/flower-pot.jpg" alt="Beautiful flower pot" className="w-64 h-64 object-cover rounded-lg shadow mb-6" />
      <img src="/cooking-utensils.jpg" alt="Cooking utensils" className="w-48 h-32 object-cover rounded-lg shadow" />
      <p className="mt-6 text-lg text-gray-600">Welcome to Amna’s Recipe Book! Select a category to view recipes.</p>
    </div>
  );
}
