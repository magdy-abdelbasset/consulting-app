import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
    title: 'تطبيق المستشارين - Consultant App',
    description: 'تطبيق شامل لإدارة الاستشارات والعملاء',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="ar" dir="rtl" data-oid="1sdgx35">
            <body className="" data-oid="k.y040a">
                {children}
            </body>
        </html>
    );
}
