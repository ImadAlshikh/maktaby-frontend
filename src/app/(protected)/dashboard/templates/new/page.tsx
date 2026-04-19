"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { TemplateForm } from "@/components/templates/TemplateForm";
import { useCreateTemplateMutation } from "@/app/(protected)/hooks/useCreateTemplateMutation";

export default function NewTemplatePage() {
  const router = useRouter();
  const { mutate: createTemplate, isPending } = useCreateTemplateMutation();

  const handleSubmit = (data: {
    name: string;
    subject: string;
    body: string;
  }) => {
    createTemplate(data, {
      onSuccess: () => {
        router.push("/dashboard/templates");
      },
      onError: (error: any) => {
        alert("خطأ: " + (error.response?.data?.message || error.message));
      },
    });
  };

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>إضافة قالب جديد</h1>
        <p className='text-sm text-gray-500 mt-1'>
          أنشئ قالب بريد جديد مع متغيرات
        </p>
      </div>

      {/* Form */}
      <TemplateForm onSubmit={handleSubmit} isLoading={isPending} />
    </div>
  );
}
