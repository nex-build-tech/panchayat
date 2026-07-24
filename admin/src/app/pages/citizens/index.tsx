import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { useAuthContext } from "@/app/contexts/auth/context";
import { list as listCitizens } from "@/services/citizens.service";
import { Page } from "@/components/shared/Page";
import { Card, Table, THead, TBody, Th, Tr, Td, Badge, Button, Spinner } from "@/components/ui";
import type { Citizen } from "@/@types/api";

export default function CitizensList() {
  const { user } = useAuthContext();
  const [citizens, setCitizens] = useState<Citizen[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const role = user?.role || "gp_admin";
  const panchayatId = role === "gp_admin" ? user?.panchayatId || 1 : undefined;

  useEffect(() => {
    async function loadCitizens() {
      try {
        setLoading(true);
        const res = await listCitizens({
          search: searchFilter || undefined,
          status: statusFilter || undefined,
          page,
          limit: 15,
          panchayatId
        });
        if (res.success && res.data) {
          setCitizens(res.data);
          if (res.pagination) {
            setTotalPages(res.pagination.pages);
          }
        }
      } catch (err: any) {
        setError(err.message || "Failed to load citizens directory");
      } finally {
        setLoading(false);
      }
    }
    loadCitizens();
  }, [panchayatId, searchFilter, statusFilter, page]);

  const columns = useMemo<ColumnDef<Citizen>[]>(() => {
    const cols: ColumnDef<Citizen>[] = [
      {
        id: "id",
        accessorKey: "id",
        header: "Citizen ID",
        cell: (info) => `#CZ-${info.getValue() as number}`,
      },
      {
        id: "name",
        accessorKey: "name",
        header: "Full Name",
        cell: (info) => (
          <span className="font-semibold text-gray-800 dark:text-dark-100">
            {info.getValue() as string}
          </span>
        ),
      },
      {
        id: "mobile",
        accessorKey: "mobile",
        header: "Mobile Number",
      },

      {
        id: "address",
        accessorKey: "address",
        header: "Residence Ward",
      }
    ];

    if (role === "super_admin") {
      cols.push({
        id: "panchayat",
        accessorKey: "panchayat_name",
        header: "Gram Panchayat",
        cell: (info) => (
          <span className="text-xs font-semibold text-primary-700 dark:text-primary-400">
            {info.getValue() as string}
          </span>
        ),
      });
    }

    cols.push(
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
        cell: (info) => {
          const val = info.getValue() as string;
          return (
            <Badge color={val === "active" ? "success" : val === "pending" ? "warning" : "neutral"}>
              {val}
            </Badge>
          );
        },
      }
    );

    return cols;
  }, [role]);

  const table = useReactTable({
    data: citizens,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Page title="Citizens Directory">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
            Citizens Registry
          </h1>
          <p className="text-gray-500 dark:text-dark-300 text-sm">
            Manage official registered residents of your Gram Panchayat.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              placeholder="Search by Name, Mobile, Aadhaar..."
              value={searchFilter}
              onChange={(e) => { setSearchFilter(e.target.value); setPage(1); }}
              className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200 w-72"
            />

            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending Verification</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div>
            <span className="text-xs text-gray-400 font-medium">
              Showing {citizens.length} citizens
            </span>
          </div>
        </Card>

        {/* Citizens Table */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : citizens.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No citizens registered under this search.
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
