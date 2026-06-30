import { APP_CONFIG } from "@/config/app";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold">
          {APP_CONFIG.name}
        </h1>

        <p className="mt-4 text-gray-600">
          {APP_CONFIG.subtitle}
        </p>
      </div>
    </main>
  );
}

export default App;