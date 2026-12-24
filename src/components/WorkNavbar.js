'use client'

import Navbar from './Navbar'

const DESTINATIONS = {
  0: '/',
  1: '/work',
  2: '/#about',
  3: '/#contact',
}

/**
 * WorkNavbar — a thin client wrapper used in the /work Server Component page.
 * Home, Work, About, and Contact use real destinations, including homepage hashes.
 */
export default function WorkNavbar() {
  const goTo = (index) => {
    window.location.href = DESTINATIONS[index] || '/'
  }

  return <Navbar goTo={goTo} current={1} destinations={DESTINATIONS} />
}
