import { ThemeProvider } from "@/components/ThemeSwitcher";
import { CommandPalette } from "@/components/CommandPalette";
import Home from "@/pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <CommandPalette />
      <Home />
    </ThemeProvider>
  );
}
