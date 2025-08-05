import "./styles/globals.css";
import Navbar from "./components/Navbar";
import { ReactNode } from "react";

export const metadata = {
  title: "Spotter.ai",
  description: "Your smart AI platform",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
