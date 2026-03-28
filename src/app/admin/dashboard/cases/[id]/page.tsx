"use client";

import Link from "next/link";
import { useState, use, useRef } from "react";
import { useCaseDetailsQuery } from "@/app/admin/hooks/useCaseDetailsQuery";
import { CaseStatusBadge } from "@/components/cases/CaseStatusBadge";
import { CaseStatus, AssignmentRole } from "@/types";
import { EditCaseModal } from "@/components/cases/EditCaseModal";
import {
  useAssignLawyerMutation,
  useRemoveLawyerMutation,
  useAssignAssistantMutation,
  useRemoveAssistantMutation,
} from "@/app/admin/hooks/useCaseTeamMutations";
import { useLawyersQuery } from "@/app/admin/hooks/useLawyersQuery";
import { useAssistantsQuery } from "@/app/admin/hooks/useAssistantsQuery";
import { useUploadCaseFileMutation } from "@/app/admin/hooks/useCaseFileMutations";
import { useProfileQuery } from "@/app/admin/hooks/useProfileQuery";

export default function CaseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;
  const [activeTab, setActiveTab] = useState<"overview" | "files" | "team">(
    "overview",
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data: caseData, isLoading } = useCaseDetailsQuery(id);

  // Mutations
  const assignLawyer = useAssignLawyerMutation();
  const removeLawyer = useRemoveLawyerMutation();
  const assignAssistant = useAssignAssistantMutation();
  const removeAssistant = useRemoveAssistantMutation();

  // Queries for team assignment dropdowns
  const { data: allLawyers } = useLawyersQuery();
  const { data: allAssistants } = useAssistantsQuery();

  const [selectedLawyerId, setSelectedLawyerId] = useState("");
  const [selectedAssistantId, setSelectedAssistantId] = useState("");
  const [selectedAssistantRole, setSelectedAssistantRole] =
    useState<AssignmentRole>("SUPPORT");

  // File Upload State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [fileTitle, setFileTitle] = useState("");
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string | null>(null);
  const [uploadTextPreview, setUploadTextPreview] = useState<string | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File View Preview State
  const [previewFile, setPreviewFile] = useState<any | null>(null);
  const [previewTextContent, setPreviewTextContent] = useState<string | null>(
    null,
  );

  const { data: profile } = useProfileQuery();
  const uploadFile = useUploadCaseFileMutation();

  if (isLoading) {
    return <div className='p-8 text-center text-gray-500'>جاري التحميل...</div>;
  }

  if (!caseData) {
    return (
      <div className='p-8 text-center text-red-500'>
        لم يتم العثور على القضية
      </div>
    );
  }

  const handleAssignLawyer = async () => {
    if (!selectedLawyerId) return;
    try {
      await assignLawyer.mutateAsync({
        caseId: id,
        lawyerId: selectedLawyerId,
      });
      setSelectedLawyerId("");
    } catch (e) {
      console.error(e);
    }
  };

  const handleRemoveLawyer = async (lawyerId: string) => {
    if (!confirm("هل أنت متأكد من إزالة هذا المحامي من القضية؟")) return;
    try {
      await removeLawyer.mutateAsync({ caseId: id, lawyerId });
    } catch (e) {
      console.error(e);
    }
  };

  const handleAssignAssistant = async () => {
    if (!selectedAssistantId) return;
    try {
      await assignAssistant.mutateAsync({
        caseId: id,
        assistantId: selectedAssistantId,
        role: selectedAssistantRole,
      });
      setSelectedAssistantId("");
    } catch (e) {
      console.error(e);
    }
  };

  const handleRemoveAssistant = async (assistantId: string) => {
    if (!confirm("هل أنت متأكد من إزالة هذا المساعد من القضية؟")) return;
    try {
      await removeAssistant.mutateAsync({ caseId: id, assistantId });
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpload = async () => {
    if (!fileToUpload || !fileTitle || !profile?.tenantId) return;
    try {
      await uploadFile.mutateAsync({
        caseId: id,
        tenantId: profile.tenantId,
        title: fileTitle,
        file: fileToUpload,
      });
      setIsUploadModalOpen(false);
      setFileToUpload(null);
      setFileTitle("");
      setUploadPreviewUrl(null);
      setUploadTextPreview(null);
    } catch (e) {
      console.error(e);
    }
  };

  const handleFileSelect = (file: File) => {
    setFileToUpload(file);
    if (!fileTitle) setFileTitle(file.name);

    // Reset previews
    setUploadPreviewUrl(null);
    setUploadTextPreview(null);

    if (file.type.startsWith("image/")) {
      if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
      const url = URL.createObjectURL(file);
      setUploadPreviewUrl(url);
    } else if (
      file.type === "text/plain" ||
      file.name.endsWith(".txt") ||
      file.name.endsWith(".md")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setUploadTextPreview(content.slice(0, 1000)); // Show first 1000 chars
      };
      reader.readAsText(file);
    }
  };

  const handlePreviewFile = async (file: any) => {
    setPreviewFile(file);
    setPreviewTextContent(null);

    const isText =
      file.type === "text/plain" ||
      file.type === "text/markdown" ||
      file.type?.startsWith("text/") ||
      file.title?.toLowerCase().endsWith(".txt") ||
      file.title?.toLowerCase().endsWith(".md");

    if (isText) {
      try {
        const response = await fetch(file.url);
        const text = await response.text();
        setPreviewTextContent(text);
      } catch (e) {
        console.error("Failed to fetch text content:", e);
        setPreviewTextContent("تعذر تحميل محتوى الملف النصي.");
      }
    }
  };

  const categoryAr =
    caseData.category === "LITIGATION"
      ? "تقاضي"
      : caseData.category === "CORPORATE"
        ? "شركات"
        : caseData.category === "FAMILY"
          ? "أحوال شخصية"
          : caseData.category === "CRIMINAL"
            ? "جنائي"
            : caseData.category === "REAL_ESTATE"
              ? "عقاري"
              : caseData.category === "INTELLECTUAL_PROPERTY"
                ? "ملكية فكرية"
                : "غير محدد";

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      {/* Header */}
      <div className='mb-8'>
        <Link
          href='/admin/dashboard/cases'
          className='text-primary hover:text-indigo-800 font-medium mb-4 inline-flex items-center gap-2 transition-colors'
        >
          <span>&rarr;</span>
          <span>العودة إلى القضايا</span>
        </Link>
        <div className='flex justify-between items-start'>
          <h1 className='text-3xl font-bold text-gray-900 mb-3'>
            {caseData.title}
          </h1>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className='bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-all flex items-center gap-2'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z'
              />
            </svg>
            تعديل القضية
          </button>
        </div>
        <div className='flex gap-4 items-center'>
          <CaseStatusBadge status={caseData.status as CaseStatus} />
          <span className='px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium'>
            {categoryAr}
          </span>
          <span className='text-gray-500 text-sm flex items-center gap-1'>
            <svg
              className='w-4 h-4'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
            تاريخ الإضافة:{" "}
            {new Date(caseData.createdAt).toLocaleDateString("ar-SA")}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className='mb-8 border-b border-gray-200'>
        <div className='flex gap-2'>
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-6 py-3 font-medium text-sm rounded-t-lg transition-colors ${
              activeTab === "overview"
                ? "bg-white text-primary-dark border-b-2 border-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
            }`}
          >
            نظرة عامة
          </button>
          <button
            onClick={() => setActiveTab("files")}
            className={`px-6 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${
              activeTab === "files"
                ? "bg-white text-primary-dark border-b-2 border-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
            }`}
          >
            الملفات
            <span className='bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs'>
              {caseData.files?.length || 0}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`px-6 py-3 font-medium text-sm rounded-t-lg transition-colors flex items-center gap-2 ${
              activeTab === "team"
                ? "bg-white text-primary-dark border-b-2 border-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
            }`}
          >
            طاقم العمل
            <span className='bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs'>
              {(caseData.lawyers?.length || 0) +
                (caseData.assistants?.length || 0)}
            </span>
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Main Content */}
          <div className='lg:col-span-2 space-y-6'>
            {/* Case Details */}
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <h2 className='text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-50 flex items-center gap-2'>
                <svg
                  className='w-5 h-5 text-indigo-500'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                  />
                </svg>
                تفاصيل القضية
              </h2>
              <div className='grid grid-cols-2 gap-y-6 gap-x-4'>
                <div>
                  <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                    رقم القضية في المحكمة
                  </label>
                  <p className='text-gray-900 mt-1 font-medium'>
                    {caseData.caseNumber || "—"}
                  </p>
                </div>
                <div>
                  <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                    المحكمة
                  </label>
                  <p className='text-gray-900 mt-1 font-medium'>
                    {caseData.court
                      ? `${caseData.court.name} - ${caseData.court.city}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                    الخصم
                  </label>
                  <p className='text-gray-900 mt-1 font-medium'>
                    {caseData.defendant || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Case Description */}
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <h2 className='text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-50 flex items-center gap-2'>
                <svg
                  className='w-5 h-5 text-indigo-500'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4 6h16M4 12h16M4 18h7'
                  />
                </svg>
                وصف القضية
              </h2>
              {caseData.description ? (
                <p className='text-gray-700 leading-relaxed max-w-none prose prose-indigo'>
                  {caseData.description}
                </p>
              ) : (
                <p className='text-gray-500 italic'>
                  لا يوجد وصف مضاف لهذه القضية.
                </p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className='space-y-6'>
            {/* Client */}
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <h3 className='text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-50 flex items-center gap-2'>
                <svg
                  className='w-5 h-5 text-indigo-500'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                  />
                </svg>
                العميل
              </h3>
              {caseData.client ? (
                <div className='space-y-4'>
                  <div>
                    <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                      الاسم
                    </label>
                    <p className='text-gray-900 mt-1 font-medium'>
                      {caseData.client.name} {caseData.client.surname}
                    </p>
                  </div>
                  {caseData.client.email && (
                    <div>
                      <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                        البريد الإلكتروني
                      </label>
                      <p className='text-gray-900 mt-1 break-all'>
                        <a
                          href={`mailto:${caseData.client.email}`}
                          className='hover:text-primary transition-colors'
                        >
                          {caseData.client.email}
                        </a>
                      </p>
                    </div>
                  )}
                  {caseData.client.phone && (
                    <div>
                      <label className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>
                        رقم الهاتف
                      </label>
                      <p className='text-gray-900 mt-1 ltr font-medium'>
                        <a
                          href={`tel:${caseData.client.phone}`}
                          className='hover:text-primary transition-colors'
                        >
                          {caseData.client.phone}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p className='text-gray-500 italic text-sm'>
                  لم يتم ربط عميل بعد.
                </p>
              )}
            </div>

            {/* Quick Team Summary */}
            <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
              <div className='flex justify-between items-center mb-4 pb-2 border-b border-gray-50'>
                <h3 className='text-lg font-bold text-gray-900 flex items-center gap-2'>
                  <svg
                    className='w-5 h-5 text-indigo-500'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
                    />
                  </svg>
                  طاقم العمل
                </h3>
                <button
                  onClick={() => setActiveTab("team")}
                  className='text-primary text-sm hover:underline'
                >
                  إدارة
                </button>
              </div>

              <div className='space-y-4'>
                <div>
                  <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2'>
                    المحامون:
                  </span>
                  {caseData.lawyers && caseData.lawyers.length > 0 ? (
                    <div className='flex flex-wrap gap-1'>
                      {caseData.lawyers.map((l) => (
                        <span
                          key={l.id}
                          className='bg-indigo-50 text-primary-dark text-xs px-2 py-1 rounded-md border border-indigo-100'
                        >
                          {l.name} {l.surname}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className='text-sm text-gray-400'>—</span>
                  )}
                </div>
                <div>
                  <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2'>
                    المساعدون:
                  </span>
                  {caseData.assistants && caseData.assistants.length > 0 ? (
                    <div className='flex flex-wrap gap-1'>
                      {caseData.assistants.map((a) => (
                        <span
                          key={a.id}
                          className='bg-emerald-50 text-emerald-700 text-xs px-2 py-1 rounded-md border border-emerald-100'
                        >
                          {a.name} {a.surname}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className='text-sm text-gray-400'>—</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === "team" && (
        <div className='space-y-6 lg:max-w-4xl'>
          {/* Lawyers Section */}
          <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
            <div className='p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center'>
              <div>
                <h3 className='text-lg font-bold text-gray-900'>
                  المحامون المكلفون
                </h3>
                <p className='text-gray-500 text-sm mt-1'>
                  المحامون المسؤولون عن هذه القضية
                </p>
              </div>
            </div>

            <div className='p-6'>
              {/* Assign Lawyer Form */}
              <div className='flex gap-3 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100 items-end'>
                <div className='grow'>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    إضافة محامٍ
                  </label>
                  <select
                    className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
                    value={selectedLawyerId}
                    onChange={(e) => setSelectedLawyerId(e.target.value)}
                  >
                    <option value=''>اختر محامياً لإضافته...</option>
                    {allLawyers
                      ?.filter(
                        (al) =>
                          !caseData.lawyers?.find((cl) => cl.id === al.id),
                      )
                      .map((lawyer) => (
                        <option key={lawyer.id} value={lawyer.id}>
                          {lawyer.user.name} {lawyer.user.surname}
                        </option>
                      ))}
                  </select>
                </div>
                <button
                  disabled={!selectedLawyerId || assignLawyer.isPending}
                  onClick={handleAssignLawyer}
                  className='bg-primary text-white px-4 py-2 text-sm rounded-md hover:bg-primary-dark transition-colors disabled:opacity-50 font-medium h-9'
                >
                  {assignLawyer.isPending ? "جاري الإضافة..." : "تعيين"}
                </button>
              </div>

              {/* Lawyers List */}
              {caseData.lawyers && caseData.lawyers.length > 0 ? (
                <ul className='divide-y divide-gray-100 border border-gray-100 rounded-lg'>
                  {caseData.lawyers.map((lawyer) => (
                    <li
                      key={lawyer.id}
                      className='flex items-center justify-between p-4 hover:bg-gray-50 transition-colors'
                    >
                      <div className='flex items-center gap-3'>
                        <div className='h-10 w-10 rounded-full bg-indigo-100 text-primary flex items-center justify-center font-bold'>
                          {lawyer.name?.[0] || "L"}
                        </div>
                        <div>
                          <Link
                            href={`/admin/dashboard/lawyers/${lawyer.id}`}
                            className='font-medium text-gray-900 hover:text-primary'
                          >
                            {lawyer.name} {lawyer.surname}
                          </Link>
                          <div className='text-sm text-gray-500 ltr'>
                            {lawyer.email}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveLawyer(lawyer.id)}
                        disabled={removeLawyer.isPending}
                        className='text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md transition-colors text-sm font-medium disabled:opacity-50'
                      >
                        إزالة
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className='text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-gray-100 border-dashed'>
                  لا يوجد محامون مكلفون بهذه القضية
                </div>
              )}
            </div>
          </div>

          {/* Assistants Section */}
          <div className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
            <div className='p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center'>
              <div>
                <h3 className='text-lg font-bold text-gray-900'>
                  المساعدون المكلفون
                </h3>
                <p className='text-gray-500 text-sm mt-1'>
                  المساعدون القانونيون أو الإداريون العاملون على القضية
                </p>
              </div>
            </div>

            <div className='p-6'>
              {/* Assign Assistant Form */}
              <div className='flex flex-col md:flex-row gap-3 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100 md:items-end'>
                <div className='grow'>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    إضافة مساعد
                  </label>
                  <select
                    className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
                    value={selectedAssistantId}
                    onChange={(e) => setSelectedAssistantId(e.target.value)}
                  >
                    <option value=''>اختر مساعداً لإضافته...</option>
                    {allAssistants
                      ?.filter(
                        (aa) =>
                          !caseData.assistants?.find((ca) => ca.id === aa.id),
                      )
                      .map((assistant) => (
                        <option key={assistant.id} value={assistant.id}>
                          {assistant.user.name} {assistant.user.surname}
                        </option>
                      ))}
                  </select>
                </div>
                <div className='w-full md:w-1/3'>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>
                    الصلوحية / الدور
                  </label>
                  <select
                    className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm'
                    value={selectedAssistantRole}
                    onChange={(e) =>
                      setSelectedAssistantRole(e.target.value as AssignmentRole)
                    }
                  >
                    <option value='SUPPORT'>دعم</option>
                    <option value='ASSISTANT'>مساعد محامٍ</option>
                  </select>
                </div>
                <button
                  disabled={!selectedAssistantId || assignAssistant.isPending}
                  onClick={handleAssignAssistant}
                  className='bg-emerald-600 text-white px-4 py-2 text-sm rounded-md hover:bg-emerald-700 transition-colors disabled:opacity-50 font-medium h-9'
                >
                  {assignAssistant.isPending ? "جاري الإضافة..." : "تعيين"}
                </button>
              </div>

              {/* Assistants List */}
              {caseData.assistants && caseData.assistants.length > 0 ? (
                <ul className='divide-y divide-gray-100 border border-gray-100 rounded-lg'>
                  {caseData.assistants.map((assistant) => (
                    <li
                      key={assistant.id}
                      className='flex items-center justify-between p-4 hover:bg-gray-50 transition-colors'
                    >
                      <div className='flex items-center gap-3'>
                        <div className='h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold'>
                          {assistant.name?.[0] || "A"}
                        </div>
                        <div>
                          <div className='font-medium text-gray-900'>
                            {assistant.name} {assistant.surname}
                            <span className='ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full inline-block'>
                              {assistant.role === "SUPPORT"
                                ? "دعم"
                                : assistant.role === "ASSISTANT"
                                  ? "مساعد محامٍ"
                                  : "الرئيسي"}
                            </span>
                          </div>
                          <div className='text-sm text-gray-500 ltr'>
                            {assistant.email}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveAssistant(assistant.id)}
                        disabled={removeAssistant.isPending}
                        className='text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md transition-colors text-sm font-medium disabled:opacity-50'
                      >
                        إزالة
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className='text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-gray-100 border-dashed'>
                  لا يوجد مساعدون مكلفون بهذه القضية
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Files Tab */}
      {activeTab === "files" && (
        <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:max-w-4xl'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-lg font-bold text-gray-900'>مرفقات القضية</h2>
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className='bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-all focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
            >
              رفع ملف
            </button>
          </div>

          {/* Upload Modal */}
          {isUploadModalOpen && (
            <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
              <div className='bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200'>
                <h3 className='text-xl font-bold text-gray-900 mb-4'>
                  رفع ملف جديد
                </h3>
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                      عنوان الملف
                    </label>
                    <input
                      type='text'
                      value={fileTitle}
                      onChange={(e) => setFileTitle(e.target.value)}
                      placeholder='مثلاً: لائحة دعوى، هوية الموكل...'
                      className='w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                      اختر الملف
                    </label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className='border-2 border-dashed border-gray-200 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all group'
                    >
                      <input
                        type='file'
                        ref={fileInputRef}
                        className='hidden'
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileSelect(file);
                        }}
                      />
                      {fileToUpload ? (
                        <div className='space-y-4'>
                          <div className='flex items-center justify-center gap-2 text-primary font-medium'>
                            <svg
                              className='w-5 h-5'
                              fill='none'
                              viewBox='0 0 24 24'
                              stroke='currentColor'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                              />
                            </svg>
                            {fileToUpload.name}
                          </div>
                          {uploadPreviewUrl && (
                            <div className='relative w-full aspect-video rounded-lg overflow-hidden border border-gray-100'>
                              <img
                                src={uploadPreviewUrl}
                                alt='Preview'
                                className='w-full h-full object-contain'
                              />
                            </div>
                          )}
                          {uploadTextPreview && (
                            <div className='w-full max-h-32 overflow-y-auto text-left text-xs bg-gray-50 p-2 rounded border border-gray-200 font-mono whitespace-pre-wrap'>
                              {uploadTextPreview}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className='space-y-2'>
                          <div className='mx-auto w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-indigo-100 transition-colors'>
                            <svg
                              className='w-6 h-6 text-gray-400 group-hover:text-indigo-500 transition-colors'
                              fill='none'
                              viewBox='0 0 24 24'
                              stroke='currentColor'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M12 4v16m8-8H4'
                              />
                            </svg>
                          </div>
                          <p className='text-sm text-gray-500'>
                            انقر هنا لاختيار ملف من جهازك
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className='flex gap-3 mt-8'>
                  <button
                    onClick={handleUpload}
                    disabled={
                      !fileToUpload || !fileTitle || uploadFile.isPending
                    }
                    className='flex-1 bg-primary text-white py-2 rounded-lg font-bold hover:bg-primary-dark disabled:opacity-50 transition-all shadow-md shadow-indigo-100'
                  >
                    {uploadFile.isPending ? "جاري الرفع..." : "رفع الآن"}
                  </button>
                  <button
                    onClick={() => {
                      setIsUploadModalOpen(false);
                      setFileToUpload(null);
                      setFileTitle("");
                      setUploadPreviewUrl(null);
                      setUploadTextPreview(null);
                    }}
                    className='px-6 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-all font-medium'
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* View Preview Modal */}
          {previewFile && (
            <div className='fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4'>
              <div className='bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col'>
                <div className='p-4 border-b border-gray-100 flex justify-between items-center'>
                  <h3 className='font-bold text-gray-900 truncate'>
                    معاينة: {previewFile.title}
                  </h3>
                  <button
                    onClick={() => setPreviewFile(null)}
                    className='p-2 hover:bg-gray-100 rounded-full transition-colors'
                  >
                    <svg
                      className='w-6 h-6 text-gray-500'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M6 18L18 6M6 6l12 12'
                      />
                    </svg>
                  </button>
                </div>
                <div className='grow overflow-auto p-4 bg-gray-50 flex items-center justify-center'>
                  {previewFile.url &&
                  (previewFile.type?.startsWith("image/") ||
                    previewFile.title
                      ?.toLowerCase()
                      .match(/\.(jpeg|jpg|gif|png|webp)$/i)) ? (
                    <img
                      src={previewFile.url}
                      alt={previewFile.title}
                      className='max-w-full max-h-full object-contain shadow-lg rounded'
                    />
                  ) : previewTextContent !== null ? (
                    <div className='w-full h-full bg-white p-6 rounded shadow-sm border border-gray-200 overflow-auto font-mono text-sm whitespace-pre-wrap text-left'>
                      {previewTextContent}
                    </div>
                  ) : (
                    <div className='text-center space-y-4'>
                      <div className='w-20 h-20 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto'>
                        <svg
                          className='w-10 h-10 text-gray-400'
                          fill='none'
                          viewBox='0 0 24 24'
                          stroke='currentColor'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                          />
                        </svg>
                      </div>
                      <p className='text-gray-500 font-medium'>
                        هذا النوع من الملفات لا يدعم المعاينة المباشرة.
                      </p>
                      <a
                        href={previewFile.url}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-block bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primary-dark transition-all shadow-md shadow-indigo-100'
                      >
                        تحميل الملف
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {caseData.files && caseData.files.length > 0 ? (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {caseData.files.map((file: any) => (
                <div
                  key={file.id}
                  className='flex items-center gap-4 p-4 border border-gray-100 rounded-lg hover:bg-gray-50 hover:border-indigo-100 transition-colors group'
                >
                  <div className='shrink-0'>
                    <div className='w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center group-hover:bg-indigo-100 transition-colors'>
                      <span className='text-primary font-bold text-xs uppercase'>
                        {file.title?.split(".").pop() ||
                          file.url?.split(".").pop() ||
                          "FILE"}
                      </span>
                    </div>
                  </div>
                  <div className='grow min-w-0'>
                    <button
                      onClick={() => handlePreviewFile(file)}
                      className='font-medium text-gray-900 truncate hover:text-primary transition-colors text-right block w-full'
                      title={file.title}
                    >
                      {file.title}
                    </button>
                    <p className='text-xs text-gray-500 mt-0.5'>
                      تاريخ الرفع:{" "}
                      {new Date(file.uploadedAt).toLocaleDateString("ar-SA")}
                    </p>
                  </div>
                  <div className='flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all'>
                    <button
                      onClick={() => handlePreviewFile(file)}
                      className='p-2 text-gray-500 hover:text-primary hover:bg-indigo-50 rounded-md transition-all'
                      title='معاينة'
                    >
                      <svg
                        className='w-5 h-5'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                        />
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                        />
                      </svg>
                    </button>
                    <a
                      href={file.url}
                      target='_blank'
                      rel='noreferrer'
                      className='p-2 text-primary hover:bg-indigo-50 rounded-md transition-all'
                      title='تحميل'
                    >
                      <svg
                        className='w-5 h-5'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4'
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className='text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-200'>
              <svg
                className='mx-auto h-12 w-12 text-gray-400 mb-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={1}
                  d='M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                />
              </svg>
              <h3 className='text-sm font-medium text-gray-900'>
                لا توجد ملفات
              </h3>
              <p className='mt-1 text-sm text-gray-500'>
                ابدأ برفع الملفات المتعلقة بهذه القضية لحفظها في سجلات المكتب.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
