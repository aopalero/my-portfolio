import "./globals.css"
import type { Metadata } from "next"
import { Anton, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { ConditionalFooter } from "@/components/contact/conditional-footer"
import { profileConfig } from "@/lib/profile-config"
import { contactConfig } from "@/lib/contact-config"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://abelpalero.dev"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileConfig.name} | ${profileConfig.role}`,
    template: `%s | ${profileConfig.name}`,
  },
  description: profileConfig.bio,
  keywords: [
    "Abel Palero",
    "Full-Stack Web Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "AI Web Applications",
    "Software Engineer",
  ],
  authors: [{ name: profileConfig.name, url: siteUrl }],
  creator: profileConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: profileConfig.name,
    title: `${profileConfig.name} | ${profileConfig.role}`,
    description: profileConfig.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileConfig.name} | ${profileConfig.role}`,
    description: profileConfig.bio,
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileConfig.name,
  jobTitle: profileConfig.role,
  description: profileConfig.bio,
  url: siteUrl,
  email: `mailto:${profileConfig.contact.email}`,
  sameAs: (profileConfig.socials ?? [])
    .map((s) => s.href)
    .filter((href) => href.startsWith("https://")),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} ${anton.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        id="top"
        className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/20 selection:text-primary m-0 p-0 transition-colors duration-200"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          >
            Skip to main content
          </a>
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <ConditionalFooter text={contactConfig.footerText} />
        </ThemeProvider>
      </body>
    </html>
  )
}
