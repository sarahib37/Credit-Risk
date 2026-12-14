import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CrediScope | Credit Risk Assessment",
    template: "%s | CrediScope",
  },

  description:
    "Assess loan applicant information with CrediScope’s machine-learning credit risk assessment workspace.",

  authors: [{ name: "CrediScope" }],
  creator: "CrediScope",
  publisher: "CrediScope",

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}