'use client';

import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { useMessages } from '@/lib/i18n/useMessages';

export interface NewsItem {
    date: string;
    content: string;
}

interface NewsProps {
    items: NewsItem[];
    title?: string;
}

export default function News({ items, title }: NewsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.news;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
        >
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">{resolvedTitle}</h2>
            <div className="space-y-2.5">
                {items.map((item, index) => (
                    <div key={index} className="flex items-baseline gap-3 sm:gap-4">
                        <span className="text-neutral-600 text-[13px] tabular-nums whitespace-nowrap w-16 sm:w-18 shrink-0">{item.date}</span>
                        <div className="text-[15px] leading-normal text-neutral-700 [&_a]:text-accent [&_a]:font-medium hover:[&_a]:underline">
                            <ReactMarkdown>{item.content}</ReactMarkdown>
                        </div>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}
