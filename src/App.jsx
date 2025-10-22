import Header from "./components/Header";
import ThemeProvider from "./components/ThemeProvider";
import { useTheme } from "./components/useTheme"; // Importo el hook para usar el tema
import "./App.css"; // Importo los estilos CSS

function App() {
  return (
    <ThemeProvider>
      <AppContent /> {/* Separo el contenido en un componente interno */}
    </ThemeProvider>
  );
}

// Componente interno que puede usar el contexto del tema
function AppContent() {
  const { theme } = useTheme(); // Obtengo el tema actual
  
  return (
    <div className={`app ${theme}`}> {/* Aplico la clase 'app' y la clase del tema */}
      <Header />
      <main className={`main-content ${theme}`}> {/* Aplico la clase del tema al contenido */}
        <p>Entregable FS</p>
        <p>Cambiá el tema haciendo click</p>
      </main>
    </div>
  );
}

export default App;
