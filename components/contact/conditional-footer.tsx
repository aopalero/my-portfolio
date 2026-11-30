"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { ContactFooter } from "./contact-footer"
import type { ContactFooterProps } from "@/lib/contact-config"

export function ConditionalFooter(props: ContactFooterProps) {
  const pathname = usePathname()

  if (pathname === "/resume" || pathname?.startsWith("/resume/")) {
    return null
  }

  return <ContactFooter {...props} />
}
