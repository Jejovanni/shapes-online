"use server";

import { createClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';

function getSupabaseAdmin() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    );
}

export async function addFAQ(formData: FormData) {
    const question = (formData.get('question') as string)?.trim();
    const answer = (formData.get('answer') as string)?.trim();
    const displayOrder = parseInt((formData.get('display_order') as string) || '1');

    if (!question || !answer) {
        throw new Error('Question and Answer are required');
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('faqs').insert([
        {
            question,
            answer,
            display_order: displayOrder,
            is_published: true,
        },
    ]);

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath('/faq');
    revalidatePath('/admin/faq');
    return { success: true };
}

export async function updateFAQ(id: string, question: string, answer: string, displayOrder: number, isPublished: boolean) {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
        .from('faqs')
        .update({
            question,
            answer,
            display_order: displayOrder,
            is_published: isPublished,
        })
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath('/faq');
    revalidatePath('/admin/faq');
    return { success: true };
}

export async function toggleFAQVisibility(id: string, currentStatus: boolean) {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
        .from('faqs')
        .update({ is_published: !currentStatus })
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath('/faq');
    revalidatePath('/admin/faq');
    return { success: true };
}

export async function deleteFAQ(id: string) {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
        .from('faqs')
        .delete()
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }

    revalidatePath('/faq');
    revalidatePath('/admin/faq');
    return { success: true };
}
