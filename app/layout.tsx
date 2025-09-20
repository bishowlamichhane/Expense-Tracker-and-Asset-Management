
import "./globals.css";
import Providers from "./contexts/Providers";
import { Toaster } from "@/components/ui/sonner"



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" />
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"/>
      </head>
      <body

      >
        <Providers>
          {children}
          <Toaster />
        </Providers>


      </body>
    </html>
  );
}
