'use client'

import Navbar from './Navbar'

/**
 * WorkNavbar — a thin client wrapper used in the /work Server Component page.
 * It renders a static-looking Navbar that links back to the home page. The
 * slider navigation (goTo) is not available here so we pass no-ops that
 * redirect instead.
 */
export default function WorkNavbar() {
  const goTo = () => {
    window.location.href = '/'
  }

  return <Navbar goTo={goTo} current={1} />
}
