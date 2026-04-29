import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react"

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="relative overflow-hidden">
        {/* Decorative gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#b8964b] to-transparent" />

        {/* Main footer hero section */}
        <div className="px-4 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            {/* Large centered logo section */}
            <div className="flex flex-col items-center text-center mb-16">
              <Link href="/" className="inline-block mb-6 transition-transform hover:scale-105">
                <Image
                  src="/images/logo-inkscape.png"
                  alt="Aviore - Design • Luxury • Legacy"
                  width={280}
                  height={200}
                  className="h-40 md:h-52 w-auto"
                  priority
                />
              </Link>
              <p className="max-w-xl text-white/60 text-sm md:text-base leading-relaxed">
                Premium architectural solutions specializing in glass and aluminum work. Transforming spaces with
                elegance and precision since 2015.
              </p>

              {/* Social links - larger and more prominent */}
              <div className="mt-8 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8964b]/30 bg-[#b8964b]/10 text-[#d4af61] transition-all hover:bg-[#b8964b] hover:text-white hover:scale-110"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer links grid */}
            <div className="grid gap-8 md:gap-12 grid-cols-2 lg:grid-cols-4 border-t border-white/10 pt-12">
              {/* Quick Links */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#b8964b]">Navigation</h4>
                <ul className="space-y-3">
                  {["Home", "Projects", "Gallery", "About", "Contact"].map((link) => (
                    <li key={link}>
                      <Link
                        href={`/${link.toLowerCase() === "home" ? "" : link.toLowerCase()}`}
                        className="group flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
                      >
                        {link}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#b8964b]">Services</h4>
                <ul className="space-y-3">
                  {["Glass Facades", "Aluminum Windows", "Sliding Doors", "Office Partitions", "Curtain Walls"].map(
                    (service) => (
                      <li key={service}>
                        <span className="text-sm text-white/60">{service}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#b8964b]">Contact</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b8964b]" />
                    <span className="text-sm text-white/60">
                      Plot 100-101, Shakti Sarover, Sringrapura, Narayan Vihar, Jaipur, Rajasthan
                      <br />
                      India
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#b8964b]" />
                    <a href="tel:+918058571020" className="text-sm text-white/60 transition-colors hover:text-white">
                      +91 8058571020
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#b8964b]" />
                    <a
                      href="mailto:contact@aviore.space"
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      contact@aviore.space | deepakjain1904@gmail.com
                    </a>
                  </li>
                </ul>
              </div>

              {/* CTA Section */}
              <div>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#b8964b]">Start a Project</h4>
                <p className="text-sm text-white/60 mb-4">
                  Ready to transform your space? Let&apos;s discuss your vision.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b8964b] to-[#d4af61] px-5 py-2.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-[#b8964b]/25 hover:scale-105"
                >
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} Aviore. All rights reserved. Design • Luxury • Legacy
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-xs text-white/40 transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-white/40 transition-colors hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
