import "./global.css";
import { ThemeProvider } from "@/components/Theme/ThemeProvider.tsx";
import { SiteHeader } from "@/components/SiteHeader.tsx";
import { SiteContent } from "@/components/SiteContent.tsx";

function App() {
  return (
    <>
      <ThemeProvider>
        <SiteHeader />
        <SiteContent />
      </ThemeProvider>
    </>
  );
}

export default App;
