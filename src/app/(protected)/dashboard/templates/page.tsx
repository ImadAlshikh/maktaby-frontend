"use client";

import React from "react";
import Link from "next/link";
import { useTemplatesQuery } from "@/app/(protected)/hooks/useTemplatesQuery";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";

export default function TemplatesPage() {
  const { data: templates, isLoading } = useTemplatesQuery();

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>قوالب البريد</h1>
        <p className='text-sm text-gray-500 mt-1'>
          إدارة قوالب البريد الإلكتروني
        </p>
      </div>

      {/* Create Button */}
      <div className='flex justify-end'>
        <Link href='/dashboard/templates/new'>
          <PrimaryButton text='إضافة قالب جديد' />
        </Link>
      </div>

      {/* Templates Grid */}
      {isLoading ? (
        <div className='text-center py-12'>
          <div className='inline-block'>
            <div className='w-8 h-8 border-4 border-gray-300 border-t-primary rounded-full animate-spin'></div>
          </div>
          <p className='text-gray-500 mt-4'>جاري التحميل...</p>
        </div>
      ) : templates && templates.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className='bg-gray-50 rounded-lg p-12 text-center'>
          <p className='text-gray-600 text-lg mb-4'>لا توجد قوالب حتى الآن</p>
          <Link href='/dashboard/templates/new'>
            <button className='inline-block px-6 py-2.5 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors'>
              إنشاء أول قالب
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
