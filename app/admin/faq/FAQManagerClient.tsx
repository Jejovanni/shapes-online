"use client";

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { Plus, Trash2, Eye, EyeOff, Save, Loader2, ArrowLeft, HelpCircle } from 'lucide-react';
import { FAQItem } from '@/lib/faqs';
import { addFAQ, updateFAQ, toggleFAQVisibility, deleteFAQ } from './actions';

export default function FAQManagerClient({ initialFaqs }: { initialFaqs: FAQItem[] }) {
    const [isPending, startTransition] = useTransition();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editQuestion, setEditQuestion] = useState('');
    const [editAnswer, setEditAnswer] = useState('');
    const [editOrder, setEditOrder] = useState<number>(1);
    const [message, setMessage] = useState<string | null>(null);

    const startEditing = (faq: FAQItem) => {
        setEditingId(faq.id);
        setEditQuestion(faq.question);
        setEditAnswer(faq.answer);
        setEditOrder(faq.display_order || 1);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditQuestion('');
        setEditAnswer('');
    };

    const handleSaveEdit = (faq: FAQItem) => {
        startTransition(async () => {
            try {
                await updateFAQ(faq.id, editQuestion, editAnswer, editOrder, faq.is_published);
                setEditingId(null);
                setMessage('FAQ updated successfully!');
                setTimeout(() => setMessage(null), 3000);
            } catch (err: any) {
                alert(`Failed to update: ${err.message}`);
            }
        });
    };

    const handleToggle = (id: string, currentStatus: boolean) => {
        startTransition(async () => {
            try {
                await toggleFAQVisibility(id, currentStatus);
            } catch (err: any) {
                alert(`Failed to toggle: ${err.message}`);
            }
        });
    };

    const handleDelete = (id: string) => {
        if (!confirm('Are you sure you want to delete this FAQ?')) return;
        startTransition(async () => {
            try {
                await deleteFAQ(id);
                setMessage('FAQ deleted!');
                setTimeout(() => setMessage(null), 3000);
            } catch (err: any) {
                alert(`Failed to delete: ${err.message}`);
            }
        });
    };

    return (
        <div className="space-y-10">
            {message && (
                <div className="p-4 bg-emerald-50 text-emerald-700 font-bold rounded-2xl border border-emerald-200 text-sm">
                    {message}
                </div>
            )}

            {/* CREATE NEW FAQ CARD */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Plus className="text-pink-600" size={20} />
                    Add New FAQ Question
                </h2>

                <form
                    action={(formData) => {
                        startTransition(async () => {
                            try {
                                await addFAQ(formData);
                                setMessage('New FAQ added successfully!');
                                setTimeout(() => setMessage(null), 3000);
                                const form = document.getElementById('add-faq-form') as HTMLFormElement;
                                form?.reset();
                            } catch (err: any) {
                                alert(`Error adding FAQ: ${err.message}`);
                            }
                        });
                    }}
                    id="add-faq-form"
                    className="space-y-4"
                >
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Question</label>
                        <input
                            required
                            name="question"
                            placeholder="e.g. How fast is delivery in Lagos?"
                            className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm focus:ring-2 focus:ring-pink-500 focus:bg-white outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Answer</label>
                        <textarea
                            required
                            name="answer"
                            rows={3}
                            placeholder="Provide the clear, helpful answer..."
                            className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm focus:ring-2 focus:ring-pink-500 focus:bg-white outline-none"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Order / Priority:</label>
                            <input
                                type="number"
                                name="display_order"
                                defaultValue={initialFaqs.length + 1}
                                className="w-20 p-2 text-center rounded-lg border border-gray-200 bg-gray-50 text-sm font-bold text-gray-900"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full sm:w-auto px-6 py-3 bg-zinc-900 hover:bg-pink-600 text-white font-bold rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2"
                        >
                            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                            <span>Publish Question</span>
                        </button>
                    </div>
                </form>
            </div>

            {/* EXISTING FAQS LIST */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <HelpCircle size={20} className="text-pink-600" />
                        Existing FAQs ({initialFaqs.length})
                    </h2>
                    <Link
                        href="/faq"
                        target="_blank"
                        className="text-xs font-bold text-pink-600 hover:underline"
                    >
                        View Public Page ↗
                    </Link>
                </div>

                <div className="space-y-4">
                    {initialFaqs.map((faq, index) => {
                        const isEditing = editingId === faq.id;

                        return (
                            <div
                                key={faq.id || index}
                                className={`p-5 rounded-2xl border transition-all ${
                                    faq.is_published
                                        ? 'bg-gray-50/50 border-gray-100'
                                        : 'bg-amber-50/30 border-amber-200 opacity-60'
                                }`}
                            >
                                {isEditing ? (
                                    <div className="space-y-3">
                                        <input
                                            value={editQuestion}
                                            onChange={(e) => setEditQuestion(e.target.value)}
                                            className="w-full p-3 rounded-lg border border-gray-300 bg-white text-sm font-bold text-gray-900 outline-none"
                                        />
                                        <textarea
                                            value={editAnswer}
                                            rows={3}
                                            onChange={(e) => setEditAnswer(e.target.value)}
                                            className="w-full p-3 rounded-lg border border-gray-300 bg-white text-sm text-gray-800 outline-none"
                                        />
                                        <div className="flex items-center justify-between pt-2">
                                            <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                                <span>Priority:</span>
                                                <input
                                                    type="number"
                                                    value={editOrder}
                                                    onChange={(e) => setEditOrder(parseInt(e.target.value) || 1)}
                                                    className="w-16 p-1 text-center rounded border border-gray-300 text-xs font-bold"
                                                />
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={cancelEditing}
                                                    className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={() => handleSaveEdit(faq)}
                                                    disabled={isPending}
                                                    className="px-4 py-2 bg-pink-600 text-white rounded-lg text-xs font-bold hover:bg-pink-700 flex items-center gap-1.5"
                                                >
                                                    <Save size={14} /> Save
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                        <div className="space-y-1 max-w-2xl">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono font-bold text-gray-400">
                                                    #{faq.display_order || index + 1}
                                                </span>
                                                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                                                    {faq.question}
                                                </h3>
                                                {!faq.is_published && (
                                                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
                                                        Hidden
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-600 whitespace-pre-line pl-6">
                                                {faq.answer}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-1.5 sm:self-center">
                                            <button
                                                onClick={() => startEditing(faq)}
                                                className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleToggle(faq.id, faq.is_published)}
                                                title={faq.is_published ? "Hide from website" : "Show on website"}
                                                className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-pink-600"
                                            >
                                                {faq.is_published ? <Eye size={16} /> : <EyeOff size={16} />}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(faq.id)}
                                                title="Delete Question"
                                                className="p-1.5 rounded-lg border border-gray-200 bg-white text-gray-400 hover:text-red-600"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
