import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

export default function Table({
  data,
  columns,
  rowSelection = {},
  setRowSelection = () => {},
}: {
  data: any;
  columns: any;
  rowSelection?: any;
  setRowSelection?: any;
}) {
  const table = useReactTable({
    data: data || [],
    columns,
    state: { rowSelection },
    enableRowSelection: true,
    enableColumnResizing: true,
    columnResizeMode: "onChange",
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = table?.getRowModel?.()?.rows || [];

  return (
    <div
      className='w-full overflow-x-auto'
      style={{ fontFamily: "var(--font-body)" }}
    >
      <table
        className='min-w-full table-fixed border-collapse'
        style={{ width: table.getTotalSize() }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{
                    width: header.getSize(),
                    background: "var(--surface-container-low)",
                    color: "var(--primary-variant)",
                    fontWeight: 500,
                    fontSize: "0.8125rem",
                    letterSpacing: "0.02em",
                    padding: "0.875rem 1rem",
                    textAlign: "start",
                    position: "relative",
                    borderBottom: "1px solid var(--surface-container-high)",
                  }}
                  {...header.column.columnDef.meta?.headerProps}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}

                  {/* Column resizer — gold on hover */}
                  {header.column.getCanResize() && (
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      style={{
                        position: "absolute",
                        top: "20%",
                        bottom: "20%",
                        right: 0,
                        width: "2px",
                        cursor: "col-resize",
                        background: "transparent",
                        borderRadius: "999px",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "var(--secondary)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "transparent")
                      }
                    />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {rows.length > 0 ? (
            rows.map((row, i) => (
              <tr
                key={row.id}
                style={{
                  background:
                    i % 2 === 0
                      ? "var(--surface-container-lowest)"
                      : "var(--surface)",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "var(--surface-container-low)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    i % 2 === 0
                      ? "var(--surface-container-lowest)"
                      : "var(--surface)")
                }
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      width: cell.column.getSize(),
                      padding: "1rem",
                      verticalAlign: "middle",
                      color: "var(--primary)",
                      fontSize: "0.875rem",
                      borderBottom: "1px solid var(--surface-container-high)",
                    }}
                    {...cell.column.columnDef.meta?.cellProps}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                style={{
                  padding: "3rem",
                  textAlign: "center",
                  color: "var(--primary-variant)",
                  fontSize: "0.9375rem",
                  fontStyle: "italic",
                  background: "var(--surface-container-lowest)",
                }}
              >
                لا توجد بيانات للعرض
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
