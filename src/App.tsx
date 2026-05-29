import "./global.css";
import { ThemeProvider } from "@/components/Theme/ThemeProvider.tsx";
import { SiteContent } from "@/components/SiteContent.tsx";

function App() {
  return (
    <>
      <ThemeProvider>
        <SiteContent />
      </ThemeProvider>
    </>
  );
}

export default App;
