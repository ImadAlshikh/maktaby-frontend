"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateAssistantMutation } from "@/app/admin/hooks/usePeopleMutations";
import { useTenantRolesQuery } from "@/app/admin/hooks/useTenantRolesQuery";
import { useCasesQuery } from "@/app/admin/hooks/useCasesQuery";
import { useAssignAssistantMutation } from "@/app/admin/hooks/useCaseTeamMutations";

export default function CreateAssistantPage() {
  const router = useRouter();
  const createMutation = useCreateAssistantMutation();

  const { data: roles } = useTenantRolesQuery();
  const { data: cases } = useCasesQuery();
  const assignAssistantMutation = useAssignAssistantMutation();

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    phone: "",
    identityNo: "",
    roleId: "",
  });

  const [selectedCases, setSelectedCases] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await createMutation.mutateAsync({ user: formData });

      // Assign assistant to cases if any are selected, defaulting AssignmentRole to ASSISTANT
      for (const caseId of selectedCases) {
        await assignAssistantMutation.mutateAsync({
          caseId,
          assistantId: created.id,
          role: "ASSISTANT",
        });
      }

      router.push(`/admin/dashboard/assistants`);
    } catch (error) {
      console.error("Failed to create assistant:", error);
    }
  };

  return (
    <div className='w-full px-6 py-6 space-y-8'>
      {/* 🔹 Header */}
      <div className='border-b border-gray-200 pb-4'>
        <h1 className='text-3xl font-bold text-gray-900'>إضافة مساعد جديد</h1>
        <p className='text-sm text-gray-500 mt-1'>
          أدخل بيانات المساعد لتسجيله في النظام
        </p>
      </div>

      <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        {/* 🔹 Section */}
        <div className='border border-gray-200 rounded-xl p-6 flex flex-col gap-4'>
          <h2 className='text-lg font-semibold text-gray-800'>
            المعلومات الأساسية
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                الاسم الأول
              </label>
              <input
                required
                placeholder='الاسم الأول'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                اسم العائلة
              </label>
              <input
                required
                placeholder='اسم العائلة'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.surname}
                onChange={(e) =>
                  setFormData({ ...formData, surname: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                البريد الإلكتروني
              </label>
              <input
                required
                type='email'
                placeholder='البريد الإلكتروني'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                رقم الهوية
              </label>
              <input
                required
                placeholder='رقم الهوية'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.identityNo}
                onChange={(e) =>
                  setFormData({ ...formData, identityNo: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                رقم الهاتف
              </label>
              <input
                required
                placeholder='رقم الهاتف'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                كلمة المرور
              </label>
              <input
                required
                type='password'
                placeholder='كلمة المرور'
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label className='block text-sm font-medium text-gray-700'>
                الرتبة / الصلاحية
              </label>
              <select
                required
                className='w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-primary outline-none'
                value={formData.roleId}
                onChange={(e) =>
                  setFormData({ ...formData, roleId: e.target.value })
                }
              >
                <option value=''>اختر الصلاحية (الدور)</option>
                {roles?.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name === "ADMIN"
                      ? "مدير"
                      : role.name === "LAWYER"
                        ? "محامي"
                        : role.name === "ASSISTANT"
                          ? "مساعد"
                          : role.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 🔹 Assignment Section */}
        <div className='border border-gray-200 rounded-xl p-6 space-y-6'>
          <h2 className='text-lg font-semibold text-gray-800'>
            تعيين المهام والقضايا (اختياري)
          </h2>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              القضايا المرتبطة
            </label>
            <select
              multiple
              className='w-full rounded-md border border-gray-300 px-3 py-2 h-32 focus:ring-2 focus:ring-primary outline-none'
              value={selectedCases}
              onChange={(e) => {
                const values = Array.from(
                  e.target.selectedOptions,
                  (o) => o.value,
                );
                setSelectedCases(values);
              }}
            >
              {cases?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.caseNumber})
                </option>
              ))}
            </select>
            <p className='text-xs text-gray-500 mt-1'>
              يمكنك تحديد أكثر من قضية بالضغط على زر Ctrl أو Cmd
            </p>
          </div>
        </div>

        {/* 🔹 Actions */}
        <div className='flex justify-between items-center pt-6 border-t border-gray-200'>
          <button
            type='button'
            onClick={() => router.back()}
            className='px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50'
          >
            رجوع
          </button>

          <button
            type='submit'
            disabled={createMutation.isPending}
            className='px-6 py-2.5 bg-primary text-white rounded-md hover:bg-primary-dark'
          >
            {createMutation.isPending ? "جاري الحفظ..." : "حفظ بيانات المساعد"}
          </button>
        </div>
      </form>
    </div>
  );
}
