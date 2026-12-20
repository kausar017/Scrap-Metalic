import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SiteAnimations() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      const animate = (targets, vars) => {
        const elements = gsap.utils.toArray(targets)
        if (elements.length) gsap.from(elements, vars)
      }

      animate('.header-inner > *, .topbar-inner > *', {
        y: -14, autoAlpha: 0, duration: 0.55, stagger: 0.07,
        ease: 'power2.out', clearProps: 'all',
      })
      animate('.hero-content > *', {
        y: 28, autoAlpha: 0, duration: 0.75, stagger: 0.12,
        ease: 'power3.out', clearProps: 'all',
      })
      animate('.page-hero .breadcrumb, .page-hero .eyebrow, .page-hero h1, .page-hero p', {
        y: 22, autoAlpha: 0, duration: 0.65, stagger: 0.1,
        ease: 'power2.out', clearProps: 'all',
      })

      gsap.utils.toArray('.section').forEach((section) => {
        const items = section.querySelectorAll(
          '.section-heading, .image-frame, .card-box, .service-visual-card, .process-card, .industry-item, .value-card, .gallery-card, .blog-card, .faq-item, .contact-panel, .quote-form, .service-scope-note, .cta-inner > *',
        )

        if (!items.length) return

        gsap.from(items, {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        })
      })

      const trustItems = gsap.utils.toArray('.trust-item')
      if (trustItems.length) {
        gsap.from(trustItems, {
          y: 20,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: '.trust-strip', start: 'top 88%', once: true },
        })
      }

      const ctaItems = gsap.utils.toArray('.cta-inner > *')
      if (ctaItems.length) {
        gsap.from(ctaItems, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: '.cta-band', start: 'top 85%', once: true },
        })
      }

      const footerItems = gsap.utils.toArray('.footer-main > *, .footer-bottom > *')
      if (footerItems.length) {
        gsap.from(footerItems, {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: '.footer', start: 'top 92%', once: true },
        })
      }
    })

    ScrollTrigger.refresh()
    return () => context.revert()
  }, [pathname])

  return null
}
