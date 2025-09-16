
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./Sidebar";
import { RecipeProvider } from "./RecipeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Amna’s Recipe Book",
  description: "Recipe manager with categories and CRUD.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
        <RecipeProvider>
          <div className="min-h-screen flex flex-row">
            <Sidebar />
            <main className="flex-1 p-8">{children}</main>
          </div>
        </RecipeProvider>
      </body>
    </html>
  );
}
