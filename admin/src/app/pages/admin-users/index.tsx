import { useEffect, useMemo, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { toast } from "sonner";
import { list as listAdmins, create as createAdmin, toggleActive } from "@/services/adminUsers.service";
import { Page } from "@/components/shared/Page";
import { Card, Table, THead, TBody, Th, Tr, Td, Badge, Button, Spinner, Input } from "@/components/ui";
import type { AdminUser } from "@/@types/api";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["super_admin", "gp_admin"]),
  panchayat_id: z.number().optional(),
  is_active: z.boolean()
});

type AdminFormValues = z.infer<typeof formSchema>;

export default function AdminUsersList() {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<AdminFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      role: "gp_admin",
      is_active: true
    }
  });

  const selectedRole = watch("role");

  useEffect(() => {
    async function loadAdmins() {
      try {
        setLoading(true);
        const res = await listAdmins();
        if (res.success && res.data) {
          setAdmins(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load admin users");
      } finally {
        setLoading(false);
      }
    }
    loadAdmins();
  }, []);

  const handleCreate: SubmitHandler<AdminFormValues> = async (data) => {
    try {
      setSubmitting(true);
      const res = await createAdmin({
        name: data.name,
        email: data.email,
        role: data.role,
        panchayat_id: data.panchayat_id || null,
        is_active: data.is_active
      });
      if (res.success && res.data) {
        setAdmins(prev => [res.data!, ...prev]);
        toast.success("Admin user created successfully (Mock)");
        setShowAddForm(false);
        reset();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to create admin");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (id: number) => {
    try {
      const res = await toggleActive(id);
      if (res.success && res.data) {
        setAdmins(prev => prev.map(u => u.id === id ? res.data! : u));
        toast.success(res.message);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to toggle status");
    }
  };

  const columns = useMemo<ColumnDef<AdminUser>[]>(() => [
    {
      id: "id",
      accessorKey: "id",
      header: "User ID",
      cell: (info) => `#ADM-${info.getValue() as number}`,
    },
    {
      id: "name",
      accessorKey: "name",
      header: "Name",
      cell: (info) => (
        <span className="font-semibold text-gray-800 dark:text-dark-100">
          {info.getValue() as string}
        </span>
      ),
    },
    {
      id: "email",
      accessorKey: "email",
      header: "Email Address",
    },
    {
      id: "role",
      accessorKey: "role",
      header: "Security Role",
      cell: (info) => {
        const val = info.getValue() as string;
        return (
          <Badge color={val === "super_admin" ? "error" : "info"} className="capitalize">
            {val.replace("_", " ")}
          </Badge>
        );
      },
    },
    {
      id: "panchayat",
      accessorKey: "panchayatName",
      header: "Assigned Panchayat",
      cell: (info) => info.getValue() ? (
        <span className="text-xs font-semibold text-primary-700 dark:text-primary-400">
          {info.getValue() as string}
        </span>
      ) : (
        <span className="text-xs text-gray-400 italic">Global Access</span>
      ),
    },
    {
      id: "status",
      accessorKey: "is_active",
      header: "Status",
      cell: (info) => {
        const val = info.getValue() as boolean;
        return (
          <Badge color={val ? "success" : "neutral"}>
            {val ? "Active" : "Suspended"}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: (info) => {
        const u = info.row.original;
        if (u.id === 1) return null; // Protect super admin
        return (
          <Button
            variant="outlined"
            color={u.is_active ? "error" : "success"}
            className="h-8 px-3 text-xs"
            onClick={() => handleToggleStatus(u.id)}
          >
            {u.is_active ? "Suspend" : "Activate"}
          </Button>
        );
      },
    }
  ], []);

  const table = useReactTable({
    data: admins,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Page title="Admin Users">
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Admin Accounts
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Super Admin view for managing CRM portal user permissions and account activity.
            </p>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? "Cancel" : "Create Admin"}
          </Button>
        </div>

        {/* Create Admin Form */}
        {showAddForm && (
          <Card className="p-6 space-y-4 max-w-xl mx-auto">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
              Create Admin Account
            </h2>
            <form onSubmit={handleSubmit(handleCreate as any)} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="e.g. Suresh Patil"
                {...register("name")}
                error={errors.name?.message}
              />
              <Input
                label="Email Address (Login Username)"
                placeholder="e.g. gpadmin@grampanchayat.gov.in"
                {...register("email")}
                error={errors.email?.message}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Role Privilege
                  </label>
                  <select
                    {...register("role")}
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  >
                    <option value="gp_admin">GP Admin (Panchayat level)</option>
                    <option value="super_admin">Super Admin (Global level)</option>
                  </select>
                </div>

                {selectedRole === "gp_admin" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                      Assign Panchayat
                    </label>
                    <select
                      {...register("panchayat_id", { valueAsNumber: true })}
                      className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                    >
                      <option value="1">Shivajinagar Gram Panchayat</option>
                      <option value="2">Koregaon Gram Panchayat</option>
                      <option value="3">Ranjangaon Gram Panchayat</option>
                      <option value="4">Khed Gram Panchayat</option>
                      <option value="5">Mulshi Gram Panchayat</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <Button type="button" variant="outlined" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Creating..." : "Save Account"}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Admins Table */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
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
          </Card>
        )}
      </div>
    </Page>
  );
}
