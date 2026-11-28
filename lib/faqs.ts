export interface FAQItem {
    id: string;
    question: string;
    answer: string;
    display_order: number;
    is_published: boolean;
    created_at?: string;
}

export const DEFAULT_FAQS: Omit<FAQItem, 'created_at'>[] = [
    {
        id: 'faq-1',
        question: 'What is Shapes Lagos?',
        answer: 'Shapes Lagos is a weight-loss brand dedicated to helping men and women regain their confidence through science-based natural ingredients.',
        display_order: 1,
        is_published: true,
    },
    {
        id: 'faq-2',
        question: 'How long has Shapes Lagos been in operation?',
        answer: 'Shapes Lagos has been in operation for 6 years.',
        display_order: 2,
        is_published: true,
    },
    {
        id: 'faq-3',
        question: 'Are Shapes Lagos products NAFDAC approved?',
        answer: 'Yes, all Shapes Lagos product lines are NAFDAC-approved.',
        display_order: 3,
        is_published: true,
    },
    {
        id: 'faq-4',
        question: 'What’s the difference between the different kits?',
        answer: "Some kits include every product while others don't—for example, the Signature and Premium kits include all our products, while the VVIP kit excludes certain items. The other two kits are designed to help customers refill their Premium and Signature kits.",
        display_order: 4,
        is_published: true,
    },
];
