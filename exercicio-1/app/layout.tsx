import { Montserrat } from "next/font/google";


const montserratFont = Montserrat({
  variable: "--font-montserrat",
  weight: ["400","700"],
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserratFont.className}`}>
          {children}
      </body>
    </html>
  );
}
