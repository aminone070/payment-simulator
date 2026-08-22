'use client'

import type { ComponentProps, ComponentType, ReactNode } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from 'lucide-react'

interface FooterLink {
  title: string
  href: string
  icon?: ComponentType<{ className?: string }>
}

interface FooterSection {
  label: string
  links: FooterLink[]
}

const footerLinks: FooterSection[] = [
  {
    label: 'Payments',
    links: [
      { title: 'Dashboard', href: '/' },
      { title: 'Payments', href: '/payments' },
      { title: 'Batch Processing', href: '/batch' },
      { title: 'Transactions', href: '/transactions' },
    ],
  },
  {
    label: 'Workspace',
    links: [
      { title: 'Accounts', href: '/accounts' },
      { title: 'Profile', href: '/profile' },
      { title: 'Settings', href: '/settings' },
      { title: 'Payment history', href: '/transactions' },
    ],
  },
  {
    label: 'Operations',
    links: [
      { title: 'Manage accounts', href: '/accounts' },
      { title: 'Send a payment', href: '/payments' },
      { title: 'Run a batch', href: '/batch' },
      { title: 'Review activity', href: '/transactions' },
    ],
  },
  {
    label: 'Connect',
    links: [
      { title: 'Facebook', href: '#', icon: FacebookIcon },
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'YouTube', href: '#', icon: YoutubeIcon },
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
    ],
  },
]

export function Footer() {
  return (
    <footer className="finpay-footer">
      <div className="finpay-footer-rule" aria-hidden="true" />

      <div className="finpay-footer-content">
        <AnimatedContainer className="finpay-footer-brand">
          <div className="finpay-footer-mark" aria-label="FinPay home">
            F
          </div>
          <p className="finpay-footer-copyright">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> FinPay. Payment simulation for modern operations.
          </p>
        </AnimatedContainer>

        <div className="finpay-footer-link-grid">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div className="finpay-footer-link-group">
                <h3 className="finpay-footer-heading">{section.label}</h3>
                <ul className="finpay-footer-links">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <Link href={link.href} className="finpay-footer-link">
                        {link.icon && <link.icon className="size-4" aria-hidden="true" />}
                        <span>{link.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  )
}

type ViewAnimationProps = {
  delay?: number
  className?: ComponentProps<typeof motion.div>['className']
  children: ReactNode
}

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
