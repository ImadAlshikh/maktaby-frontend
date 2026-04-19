import React from "react";
import Link from "next/link";
import { Template } from "@/app/(protected)/hooks/useTemplatesQuery";
import { useDeleteTemplateMutation } from "@/app/(protected)/hooks/useDeleteTemplateMutation";

interface TemplateCardProps {
  template: Template;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ template }) => {
  const { mutate: deleteTemplate, isPending } = useDeleteTemplateMutation();

  const handleDelete = () => {
    if (confirm("هل أنت متأكد من حذف هذا القالب؟")) {
      deleteTemplate(template.id);
    }
  };

  return (
    <div className='bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow p-6'>
      <div className='space-y-4'>
        <h3 className='font-semibold text-lg text-gray-900 line-clamp-2'>
          {template.name}
        </h3>

        <div className='bg-gray-50 p-3 rounded-md'>
          <p className='text-sm font-medium text-gray-600 mb-1'>الموضوع:</p>
          <p className='text-sm text-gray-600 line-clamp-2'>
            {template.subject}
          </p>
        </div>

        <div className='bg-gray-50 p-3 rounded-md'>
          <p className='text-sm font-medium text-gray-600 mb-1'>المحتوى:</p>
          <p className='text-sm text-gray-600 line-clamp-3'>{template.body}</p>
        </div>

        <div className='flex gap-2 justify-end pt-2'>
          <Link
            href={`/dashboard/templates/${template.id}/edit`}
            className='text-sm px-4 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors'
          >
            تعديل
          </Link>
          <button
            onClick={handleDelete}
            disabled={isPending}
            className='text-sm px-4 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors disabled:opacity-50'
          >
            {isPending ? "جاري الحذف..." : "حذف"}
          </button>
        </div>
      </div>
    </div>
  );
};
