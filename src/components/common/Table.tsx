import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

export default function Table({
  data,
  columns,
  rowSelection,
  setRowSelection,
}: {
  data: any;
  columns: any;
  rowSelection: any;
  setRowSelection: any;
}) {
  const table = useReactTable({
    data: data || [],
    columns,
    state: { rowSelection },
    enableRowSelection: true,

    enableColumnResizing: true,
    columnResizeMode: "onChange",
    // columnResizeDirection: "ltr",

    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = table?.getRowModel?.()?.rows || [];

  return (
    <div className='w-full overflow-x-auto'>
      <table
        className='min-w-full table-fixed border-collapse border-spacing-0 rounded-lg overflow-hidden [&_td]:border [&_th]:border [&_th]:bg-gray-100 [&_td]:border-gray-200 [&_th]:border-gray-200'
        style={{ width: table.getTotalSize() }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{ width: header.getSize() }} // 🔥 مهم جداً
                  className='relative px-3 py-2 text-start'
                  {...header.column.columnDef.meta?.headerProps}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}

                  {/* 🔥 هذا هو resizer */}
                  {header.column.getCanResize() && (
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className='absolute top-0 h-full w-1 cursor-col-resize select-none bg-transparent hover:bg-blue-500'
                      style={{
                        right: 0, // RTL
                        transform: "translateX(50%)",
                      }}
                    />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className='px-3 py-2 align-middle'
                    style={{ width: cell.column.getSize() }} // 🔥 لازم
                    {...cell.column.columnDef.meta?.cellProps}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className='text-center py-4'>
                لا يوجد بيانات
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
