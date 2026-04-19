"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PrimaryButton } from "@/components/buttons/PrimaryButton";
import { SecondaryButton } from "@/components/buttons/SecondaryButton";
import { VariablesDisplay } from "./VariableSelectButton";

interface TemplateFormProps {
  onSubmit: (data: { name: string; subject: string; body: string }) => void;
  isLoading?: boolean;
  initialData?: {
    name: string;
    subject: string;
    body: string;
  };
}

export const TemplateForm: React.FC<TemplateFormProps> = ({
  onSubmit,
  isLoading = false,
  initialData = { name: "", subject: "", body: "" },
}) => {
  const router = useRouter();
  const [formData, setFormData] = useState(initialData);
  const [selectedField, setSelectedField] = useState<"subject" | "body" | null>(
    null,
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVariableSelect = (variable: string) => {
    if (selectedField === "subject") {
      const textarea = document.getElementById(
        "subject",
      ) as HTMLTextAreaElement;
      if (textarea) {
        const startPos = textarea.selectionStart;
        const endPos = textarea.selectionEnd;
        const textBefore = formData.subject.substring(0, startPos);
        const textAfter = formData.subject.substring(endPos);
        const newText = textBefore + " " + variable + " " + textAfter;
        setFormData((prev) => ({
          ...prev,
          subject: newText,
        }));
        setTimeout(() => {
          textarea.focus();
          textarea.setSelectionRange(
            startPos + variable.length + 2,
            startPos + variable.length + 2,
          );
        }, 0);
      }
    } else if (selectedField === "body") {
      const textarea = document.getElementById("body") as HTMLTextAreaElement;
      if (textarea) {
        const startPos = textarea.selectionStart;
        const endPos = textarea.selectionEnd;
        const textBefore = formData.body.substring(0, startPos);
        const textAfter = formData.body.substring(endPos);
        const newText = textBefore + " " + variable + " " + textAfter;
        setFormData((prev) => ({
          ...prev,
          body: newText,
        }));
        setTimeout(() => {
          textarea.focus();
          textarea.setSelectionRange(
            startPos + variable.length + 2,
            startPos + variable.length + 2,
          );
        }, 0);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.subject.trim() ||
      !formData.body.trim()
    ) {
      alert("يرجى ملء جميع الحقول");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className='w-full flex flex-col gap-6'>
      {/* 🔹 Template Name Section */}
      <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
        <h2 className='text-lg font-semibold text-gray-800'>معلومات القالب</h2>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='name'
            className='block text-sm font-medium text-gray-700'
          >
            اسم القالب
          </label>
          <input
            id='name'
            name='name'
            type='text'
            placeholder='مثال: تحديث القضية'
            value={formData.name}
            onChange={handleInputChange}
            required
            className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
          />
        </div>
      </div>

      {/* 🔹 Variables Display */}
      <div className='border border-gray-200 rounded-xl p-6'>
        <VariablesDisplay onVariableClick={handleVariableSelect} />
      </div>

      {/* 🔹 Subject Section */}
      <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
        <h2 className='text-lg font-semibold text-gray-800'>موضوع البريد</h2>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='subject'
            className='block text-sm font-medium text-gray-700'
          >
            موضوع البريد الإلكتروني
          </label>
          <label
            className={`text-xs font-medium transition-colors ${
              selectedField === "subject" ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {selectedField === "subject"
              ? "حقل نشط - انقر على متغير لإضافته"
              : "انقر لتحديد هذا الحقل"}
          </label>
          <textarea
            id='subject'
            name='subject'
            placeholder='موضوع البريد الإلكتروني'
            value={formData.subject}
            onChange={handleInputChange}
            onFocus={() => setSelectedField("subject")}
            required
            rows={2}
            className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none resize-none'
          />
        </div>
      </div>

      {/* 🔹 Body Section */}
      <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
        <h2 className='text-lg font-semibold text-gray-800'>محتوى البريد</h2>

        <div className='flex flex-col gap-1.5'>
          <label
            htmlFor='body'
            className='block text-sm font-medium text-gray-700'
          >
            نص البريد الإلكتروني
          </label>
          <label
            className={`text-xs font-medium transition-colors ${
              selectedField === "body" ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {selectedField === "body"
              ? "حقل نشط - انقر على متغير لإضافته"
              : "انقر لتحديد هذا الحقل"}
          </label>
          <textarea
            id='body'
            name='body'
            placeholder='نص البريد الإلكتروني'
            value={formData.body}
            onChange={handleInputChange}
            onFocus={() => setSelectedField("body")}
            required
            rows={10}
            className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none resize-none'
          />
        </div>
      </div>

      {/* 🔹 Submit Buttons */}
      <div className='flex justify-end gap-3 pt-4'>
        <SecondaryButton text='إلغاء' onClick={() => router.back()} />
        <PrimaryButton
          type='submit'
          text='حفظ القالب'
          isPending={isLoading}
          pendingText='جاري الحفظ...'
        />
      </div>
    </form>
  );
};
