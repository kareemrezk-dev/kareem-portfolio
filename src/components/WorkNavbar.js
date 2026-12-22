'use client'

import Navbar from './Navbar'

/**
 * WorkNavbar — a thin client wrapper used in the /work Server Component page.
 * It renders the shared Navbar and sends navigation back to the home page.
 */
export default function WorkNavbar() {
  const goTo = () => {
    window.location.href = '/'
  }

  return <Navbar goTo={goTo} current={1} />
}
