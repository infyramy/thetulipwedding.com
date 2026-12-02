import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface FAQItemProps {
    id: string;
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ id, question, answer, isOpen, onClick }) => {
    return (
        <div className="overflow-hidden">
            <button
                type="button"
                onClick={onClick}
                aria-expanded={isOpen}
                aria-controls={isOpen ? id : undefined}
                className="w-full flex min-h-16 items-center justify-between gap-4 py-4 text-left text-charcoal transition-colors hover:text-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark"
            >
                <span className="font-medium leading-snug flex items-center gap-3">
                    <HelpCircle size={18} className="text-primaryDark shrink-0" aria-hidden="true" />
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                    className="shrink-0"
                >
                    <ChevronDown size={20} className="text-gray-500" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                    >
                        <div className="pb-5 pl-8 pr-10 text-sm leading-relaxed text-gray-700 sm:pl-9 sm:text-base">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "Adakah The Tulip Weddings menawarkan pakej lengkap untuk majlis perkahwinan?",
            answer: "Ya, kami adalah 'One Stop Wedding Centre' yang menyediakan perkhidmatan merangkumi Dewan, Katering, Butik Pengantin (Busana), dan Pelamin di bawah satu bumbung bagi memudahkan urusan hari bahagia anda."
        },
        {
            question: "Bagaimana cara untuk menempah tarikh majlis?",
            answer: "Untuk menempah tarikh, anda boleh hubungi perunding perkahwinan kami terus melalui butang WhatsApp yang disediakan. Tarikh rasmi akan dikunci setelah perbincangan awal dan urusan tempahan diselesaikan."
        },
        {
            question: "Bolehkah saya menempah salah satu servis secara berasingan (contohnya katering atau dewan sahaja)?",
            answer: "Kami pakar dalam menyediakan pakej perkahwinan yang komprehensif. Walaubagaimanapun, kami sentiasa sedia berbincang sekiranya anda mempunyai keperluan spesifik. Sila hubungi kami untuk sebarang pertanyaan lanjut mengenai fleksibiliti pakej."
        },
        {
            question: "Berapakah kapasiti tetamu untuk dewan bagi sesebuah majlis?",
            answer: "Dewan kami mempunyai kemudahan ruang yang selesa dan susunan yang fleksibel untuk menampung para jemputan. Untuk pengesahan bilangan tetamu secara tepat berdasarkan jenis majlis anda (buffet atau dome), kami sarankan anda menetapkan sesi konsultasi bersama kami."
        },
        {
            question: "Adakah kemudahan tempat letak kereta (parking) disediakan?",
            answer: "Ya, kemudahan letak kereta ada disediakan demi menjamin keselesaan tetamu anda semasa majlis berlangsung."
        }
    ];

    return (
        <div className="w-full">
            <div className="mb-8">
                <h2 id="faq-title" className="font-serif text-3xl font-medium mb-3 text-charcoal">Soalan Lazim</h2>
                <p className="text-gray-700">Jawapan ringkas untuk perkara yang sering ditanya.</p>
            </div>

            <div className="divide-y divide-gray-200 border-y border-gray-200">
                {faqs.map((faq, index) => (
                    <FAQItem
                        key={index}
                        id={`faq-answer-${index}`}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openIndex === index}
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    />
                ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-6">
                <p className="text-sm text-gray-700">Perlukan maklumat lanjut?</p>
                <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primaryDark underline decoration-primaryDark/40 underline-offset-4 hover:decoration-primaryDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryDark"
                >
                    <MessageCircle size={17} aria-hidden="true" />
                    WhatsApp kami
                    <ArrowRight size={15} aria-hidden="true" />
                </a>
            </div>
        </div>
    );
};

export default FAQ;
