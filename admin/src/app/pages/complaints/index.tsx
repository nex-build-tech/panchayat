import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { useAuthContext } from "@/app/contexts/auth/context";
import { list as listComplaints } from "@/services/complaints.service";
import { Page } from "@/components/shared/Page";
import { Card, Table, THead, TBody, Th, Tr, Td, Badge, Button, Spinner } from "@/components/ui";
import type { Complaint } from "@/@types/api";

const statusColors: Record<string, "info" | "warning" | "success" | "error"> = {
  open: "info",
  in_progress: "warning",
  resolved: "success",
  rejected: "error",
};

export default function ComplaintsList() {
  const { user } = useAuthContext();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filtering & Pagination State
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const role = user?.role || "gp_admin";
  const panchayatId = role === "gp_admin" ? user?.panchayatId || 1 : undefined;

  useEffect(() => {
    async function loadComplaints() {
      try {
        setLoading(true);
        const res = await listComplaints(panchayatId, {
          status: statusFilter || undefined,
          category: categoryFilter || undefined,
          page,
          limit: 10
        });
        if (res.success && res.data) {
          setComplaints(res.data);
          if (res.pagination) {
            setTotalPages(res.pagination.pages);
          }
        }
      } catch (err: any) {
        setError(err.message || "Failed to load complaints");
      } finally {
        setLoading(false);
      }
    }
    loadComplaints();
  }, [panchayatId, statusFilter, categoryFilter, page]);

  const columns = useMemo<ColumnDef<Complaint>[]>(() => {
    const cols: ColumnDef<Complaint>[] = [
      {
        id: "ref",
        accessorKey: "reference_no",
        header: "Ref No",
        cell: (info) => (
          <span className="font-semibold text-gray-700 dark:text-dark-200">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        id: "citizen",
        accessorKey: "citizen_name",
        header: "Citizen",
        cell: (info) => (
          <div>
            <div className="font-medium text-gray-800 dark:text-dark-100">{info.getValue() as string}</div>
            <div className="text-xs text-gray-400">{info.row.original.citizen_mobile}</div>
          </div>
        ),
      },
      {
        id: "category",
        accessorKey: "category",
        header: "Category",
        cell: (info) => (
          <span className="capitalize">{info.getValue() as string}</span>
        ),
      },
    ];

    // If Super Admin, show the Panchayat column
    if (role === "super_admin") {
      cols.push({
        id: "panchayat",
        accessorKey: "panchayat_name",
        header: "Gram Panchayat",
        cell: (info) => (
          <span className="text-xs font-medium text-primary-700 dark:text-primary-400">
            {info.getValue() as string}
          </span>
        ),
      });
    }

    cols.push(
      {
        id: "created",
        accessorKey: "created_at",
        header: "Filed On",
        cell: (info) => new Date(info.getValue() as string).toLocaleDateString(),
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
        cell: (info) => {
          const val = info.getValue() as string;
          return (
            <Badge color={statusColors[val] || "neutral"} className="capitalize">
              {val.replace("_", " ")}
            </Badge>
          );
        },
      },
      {
        id: "actions",
        header: "Actions",
        cell: (info) => (
          <Link to={`/complaints/${info.row.original.id}`}>
            <Button variant="outlined" className="h-8 px-3 text-xs">
              Manage
            </Button>
          </Link>
        ),
      }
    );

    return cols;
  }, [role]);

  const table = useReactTable({
    data: complaints,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Page title="Complaints">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
            Complaints Management
          </h1>
          <p className="text-gray-500 dark:text-dark-300 text-sm">
            Review and resolve public grievances filed by rural citizens.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            <div>
              <label className="block text-xs text-gray-400 font-semibold mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
              >
                <option value="">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-400 font-semibold mb-1">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
                className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
              >
                <option value="">All Categories</option>
                <option value="water_supply">Water Supply</option>
                <option value="road">Road Damage</option>
                <option value="drainage">Drainage</option>
                <option value="electricity">Electricity</option>
                <option value="garbage">Garbage</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <span className="text-xs text-gray-400 font-medium">
              Showing {complaints.length} records
            </span>
          </div>
        </Card>

        {/* Complaints Table */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : complaints.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No complaints found matching selected criteria.
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="min-w-full overflow-x-auto">
              <Table className="w-full text-left rtl:text-right">
                <THead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <Tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <Th
                          key={header.id}
                          className="dark:bg-dark-800 dark:text-dark-100 bg-gray-50 font-semibold text-gray-700 text-xs uppercase"
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </Th>
                      ))}
                    </Tr>
                  ))}
                </THead>
                <TBody>
                  {table.getRowModel().rows.map((row) => (
                    <Tr
                      key={row.id}
                      className="dark:border-b-dark-600 border-b border-gray-150 last:border-none hover:bg-gray-50 dark:hover:bg-dark-850"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <Td key={cell.id} className="py-3 px-4 text-sm text-gray-600 dark:text-dark-200">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </Td>
                      ))}
                    </Tr>
                  ))}
                </TBody>
              </Table>
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between p-4 border-t border-gray-150 dark:border-dark-600">
                <Button
                  variant="outlined"
                  className="h-8 px-3 text-xs"
                  onClick={() => setPage(p => Math.max(p - 1, 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-xs text-gray-500">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outlined"
                  className="h-8 px-3 text-xs"
                  onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>
    </Page>
  );
}
