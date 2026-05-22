import "./globals.css";

export const metadata = {
  title: "Fauziah Vanny Habibah - Personal Website",
  description: "Cretivox Internship Experience Endurance Test",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative">
        
        <div className="fixed top-6 right-6 md:right-10 z-50 pointer-events-none">
          <img 
            src="/images/Logo Cretivox - Black.png" 
            alt="Cretivox Logo" 
            className="h-5 md:h-7 w-auto invert opacity-80" 
          />
        </div>

        {children}
      </body>
    </html>
  );
}