import { Lexend } from "next/font/google";
import "./globals.css";
import NavBar from "../components/layouts/NavBar";
import Footer from "../components/layouts/Footer";
import localFont from "next/font/local";


const lexend = Lexend ({
  weight: ["100", "200", "400", "500", "600", "800"],
  subsets: ["latin"],
});


export const fontBangla = localFont({
  src: "./../fonts/mayaboti-normal.ttf",
});

export const metadata = {
  metadataBase: new URL("https://hero-kids-web-app-shiful33-shiful33s-projects.vercel.app"),
  title: {
    default: "Hero Kids - সেরা শিক্ষামূলক খেলনার দোকান",
    template: "%s | Hero Kids",
  },
  description: "শিশুদের মেধা বিকাশে সহায়ক এবং নিরাপদ শিক্ষামূলক খেলনা কিনুন সাশ্রয়ী মূল্যে। আমাদের কাছে পাবেন ১-২০ পর্যন্ত গণনা শেখার বোর্ডসহ আরও অনেক কিছু।",
  keywords: ["Hero Kids", "Educational Toys BD", "খেলনা", "শিশুদের পড়াশোনা", "Learning Board"],
  
  openGraph: {
    title: "Hero Kids - শিশুদের জন্য সেরা লার্নিং টয়",
    description: "সাশ্রয়ী মূল্যে শিশুদের জন্য মানসম্মত এবং নিরাপদ খেলনা এখন অনলাইনে।",
    url: "https://herokids-shop.com",
    siteName: "Hero Kids",
    images: [
      {
        url: "https://i.ibb.co.com/LD7S2ZTY/home.png",
        width: 1200,
        height: 630,
        alt: "Hero Kids Homepage Preview",
      },
    ],
    locale: "bn_BD",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hero Kids - খেলনা ও শিক্ষা",
    description: "শিশুদের জন্য প্রি-স্কুল লার্নিং বোর্ডের বিশাল কালেকশন।",
    images: ["https://i.ibb.co.com/gZM1NtN6/products.png"], 
  },

  icons: {
    icon: "https://i.ibb.co.com/FkWzLv4Y/logo.webp",
    apple: "https://i.ibb.co.com/FkWzLv4Y/logo.webp",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${lexend.className} antialiased`}
      >
        <header className="py-2 mx-auto md:w-11/12">
          <NavBar />
        </header>
        <main className="py-2 mx-auto md:w-11/12 min-h-[calc(100vh-302px)]">
          {children}
        </main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
