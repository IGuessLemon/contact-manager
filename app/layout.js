import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'Contact Manager',
  description: 'Mobile-first contact management application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
