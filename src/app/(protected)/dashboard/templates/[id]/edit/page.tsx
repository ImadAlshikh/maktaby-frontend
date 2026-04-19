"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import { TemplateForm } from "@/components/templates/TemplateForm";
import { useTemplateDetailQuery } from "@/app/(protected)/hooks/useTemplateDetailQuery";
import { useUpdateTemplateMutation } from "@/app/(protected)/hooks/useUpdateTemplateMutation";

export default function EditTemplatePage() {
  const router = useRouter();
  const params = useParams();
  const templateId = params.id as string;

  const { data: template, isLoading } = useTemplateDetailQuery(templateId);
  const { mutate: updateTemplate, isPending } = useUpdateTemplateMutation();

  const handleSubmit = (data: {
    name: string;
    subject: string;
    body: string;
  }) => {
    updateTemplate(
      { id: templateId, data },
      {
        onSuccess: () => {
          router.push("/dashboard/templates");
        },
        onError: (error: any) => {
          alert("خطأ: " + (error.response?.data?.message || error.message));
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className='w-full px-6 py-6'>
        <div className='text-center py-12'>
          <div className='inline-block'>
            <div className='w-8 h-8 border-4 border-gray-300 border-t-primary rounded-full animate-spin'></div>
          </div>
          <p className='text-gray-500 mt-4'>جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className='w-full px-6 py-6'>
        <div className='text-center py-12'>
          <p className='text-gray-600 text-lg'>القالب غير موجود</p>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>تعديل القالب</h1>
        <p className='text-sm text-gray-500 mt-1'>
          تعديل قالب البريد والمتغيرات
        </p>
      </div>

      {/* Form */}
      <TemplateForm
        onSubmit={handleSubmit}
        isLoading={isPending}
        initialData={{
          name: template.name,
          subject: template.subject,
          body: template.body,
        }}
      />
    </div>
  );
}
