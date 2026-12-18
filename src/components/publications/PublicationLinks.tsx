'use client';

import { Github, FileText, Globe, Database, Link2 } from 'lucide-react';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';

const linkButtonClassName = "inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white transition-colors";

// Paper / Code / Project / Dataset / DOI buttons, shown only for the links a publication has
export default function PublicationLinks({ pub, compact }: { pub: Publication; compact?: boolean }) {
    const messages = useMessages();
    const links = [
        { href: pub.url, icon: FileText, kind: "paper", label: compact && pub.url?.includes("arxiv.org/") ? "arXiv" : messages.publications.paper },
        { href: pub.code, icon: Github, kind: "code", label: compact && pub.code?.includes("github.com/") ? "GitHub" : messages.publications.code },
        { href: pub.project, icon: Globe, kind: "project", label: messages.publications.project },
        { href: pub.dataset, icon: Database, kind: "dataset", label: messages.publications.dataset },
        { href: pub.doi && `https://doi.org/${pub.doi}`, icon: Link2, kind: 'doi', label: 'DOI' },
    ].filter(link => link.href);

    return (
        <>
            {links.map(link => (
                <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={compact ? `resource ${link.kind}` : linkButtonClassName}
                >
                    {compact && <link.icon size={14} aria-hidden="true" />}
                    {link.label}
                </a>
            ))}
        </>
    );
}
