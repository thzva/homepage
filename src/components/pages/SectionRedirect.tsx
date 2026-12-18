'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SectionRedirect({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  useEffect(() => { router.replace(href); }, [href, router]);
  return <Link href={href}>{label} →</Link>;
}
