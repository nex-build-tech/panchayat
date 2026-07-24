import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { toast } from "sonner";
import { useAuthContext } from "@/app/contexts/auth/context";
import { list as listBills, generateBills } from "@/services/waterBills.service";
import { Page } from "@/components/shared/Page";
import { Card, Table, THead, TBody, Th, Tr, Td, Badge, Button, Spinner, Input } from "@/components/ui";
import type { WaterBill } from "@/@types/api";

const monthNames = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function WaterBills() {
  const { user } = useAuthContext();
  const [bills, setBills] = useState<WaterBill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [paidFilter, setPaidFilter] = useState<string>("");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Generate bills state
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [genMonth, setGenMonth] = useState<number>(new Date().getMonth() + 1);
  const [genYear, setGenYear] = useState<number>(new Date().getFullYear());
  const [genRate, setGenRate] = useState<number>(150);
  const [generating, setGenerating] = useState(false);

  const role = user?.role || "gp_admin";
  const panchayatId = role === "gp_admin" ? user?.panchayatId || 1 : undefined;

  useEffect(() => {
    async function loadBills() {
      try {
        setLoading(true);
        const res = await listBills(panchayatId, {
          paid: paidFilter === "" ? undefined : paidFilter === "true",
          search: searchFilter || undefined,
          page,
          limit: 10
        });
        if (res.success && res.data) {
          setBills(res.data);
          if (res.pagination) {
            setTotalPages(res.pagination.pages);
          }
        }
      } catch (err: any) {
        setError(err.message || "Failed to load water bills");
      } finally {
        setLoading(false);
      }
    }
    loadBills();
  }, [panchayatId, paidFilter, searchFilter, page]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!panchayatId) {
      toast.error("Please select a specific Gram Panchayat before generating bills.");
      return;
    }
    try {
      setGenerating(true);
      const res = await generateBills(panchayatId, genMonth, genYear, genRate);
      if (res.success) {
        toast.success(res.message);
        setShowGenerateModal(false);
        // Reload list
        setPage(1);
        const listRes = await listBills(panchayatId, { page: 1, limit: 10 });
        if (listRes.data) setBills(listRes.data);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to generate bills");
    } finally {
      setGenerating(false);
    }
  };

  const columns = useMemo<ColumnDef<WaterBill>[]>(() => {
    const cols: ColumnDef<WaterBill>[] = [
      {
        id: "id",
        accessorKey: "id",
        header: "Bill ID",
        cell: (info) => `#WB-${info.getValue() as number}`,
      },
      {
        id: "citizen",
        accessorKey: "citizen_name",
        header: "Citizen Name",
        cell: (info) => (
          <span className="font-semibold text-gray-800 dark:text-dark-100">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        id: "period",
        header: "Billing Period",
        cell: (info) => `${monthNames[info.row.original.month]} ${info.row.original.year}`,
      },
      {
        id: "amount",
        accessorKey: "amount",
        header: "Amount Due",
        cell: (info) => `₹${(info.getValue() as number).toFixed(2)}`,
      },
      {
        id: "status",
        accessorKey: "paid",
        header: "Status",
        cell: (info) => {
          const val = info.getValue() as boolean;
          return (
            <Badge color={val ? "success" : "warning"}>
              {val ? "Paid" : "Unpaid"}
            </Badge>
          );
        },
      },
      {
        id: "receipt",
        accessorKey: "receipt_no",
        header: "Receipt / TXN Ref",
        cell: (info) => {
          const original = info.row.original;
          if (!original.paid) return <span className="text-gray-400 italic text-xs">Pending payment</span>;
          return (
            <div>
              <div className="font-medium text-xs text-gray-800 dark:text-dark-200">{original.receipt_no}</div>
              <div className="text-[10px] text-gray-400">{original.payment_ref}</div>
            </div>
          );
        },
      }
    ];

    return cols;
  }, []);

  const table = useReactTable({
    data: bills,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Page title="Water Bills">
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Water Tax Bills
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Track water tax assessments, bills status, and receipts.
            </p>
          </div>
          {role === "gp_admin" && (
            <Button onClick={() => setShowGenerateModal(true)}>
              Generate Monthly Bills
            </Button>
          )}
        </div>

        {/* Generate Modal */}
        {showGenerateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="p-6 max-w-md w-full space-y-4">
              <h2 className="text-lg font-bold text-gray-800 dark:text-dark-100">
                Generate Water Bills
              </h2>
              <p className="text-sm text-gray-500">
                This will automatically generate unpaid water tax bills for all active households in the Panchayat.
              </p>
              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Billing Month</label>
                    <select
                      value={genMonth}
                      onChange={(e) => setGenMonth(parseInt(e.target.value, 10))}
                      className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 text-gray-700 dark:text-dark-200"
                    >
                      {monthNames.map((name, idx) => idx > 0 && (
                        <option key={idx} value={idx}>{name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Billing Year</label>
                    <input
                      type="number"
                      value={genYear}
                      onChange={(e) => setGenYear(parseInt(e.target.value, 10))}
                      className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 text-gray-700 dark:text-dark-200"
                    />
                  </div>
                </div>
                <Input
                  label="Flat Rate (₹)"
                  type="number"
                  value={genRate}
                  onChange={(e) => setGenRate(parseFloat(e.target.value))}
                />
                <div className="flex justify-end space-x-3 pt-2">
                  <Button type="button" variant="outlined" onClick={() => setShowGenerateModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={generating}>
                    {generating ? "Generating..." : "Generate Bills"}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Filters */}
        <Card className="p-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Search by Citizen name..."
              value={searchFilter}
              onChange={(e) => { setSearchFilter(e.target.value); setPage(1); }}
              className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200 w-64"
            />

            <select
              value={paidFilter}
              onChange={(e) => { setPaidFilter(e.target.value); setPage(1); }}
              className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
            >
              <option value="">All Statuses</option>
              <option value="true">Paid</option>
              <option value="false">Unpaid</option>
            </select>
          </div>
          <div>
            <span className="text-xs text-gray-400 font-medium">
              Showing {bills.length} bills
            </span>
          </div>
        </Card>

        {/* Bills Table */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : bills.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No bills registered in this system.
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
