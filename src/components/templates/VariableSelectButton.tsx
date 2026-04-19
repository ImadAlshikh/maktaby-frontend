import React from "react";

const TEMPLATE_VARIABLES = [
  { label: "اسم العميل", value: "{{clientName}}" },
  { label: "بريد العميل الإلكتروني", value: "{{clientEmail}}" },
  { label: "هاتف العميل", value: "{{clientPhone}}" },
  { label: "رقم القضية", value: "{{caseNumber}}" },
  { label: "عنوان القضية", value: "{{caseTitle}}" },
  { label: "حالة القضية", value: "{{caseStatus}}" },
  { label: "اسم المحامي", value: "{{lawyerName}}" },
  { label: "بريد المحامي الإلكتروني", value: "{{lawyerEmail}}" },
  { label: "المحكمة", value: "{{court}}" },
  { label: "المدعى عليه", value: "{{defendant}}" },
  { label: "التاريخ", value: "{{date}}" },
];

interface VariablesDisplayProps {
  onVariableClick: (variable: string) => void;
}

export const VariablesDisplay: React.FC<VariablesDisplayProps> = ({
  onVariableClick,
}) => {
  return (
    <div className='space-y-3'>
      <h3 className='text-sm font-medium text-gray-700'>المتغيرات المتاحة</h3>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2'>
        {TEMPLATE_VARIABLES.map((variable) => (
          <button
            key={variable.value}
            type='button'
            onClick={() => onVariableClick(variable.value)}
            className='text-xs px-2.5 py-1.5 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors border border-blue-200 font-medium'
            title={variable.label}
          >
            {variable.label}
          </button>
        ))}
      </div>
    </div>
  );
};
