import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { list as listSchemes, create as createScheme, update as updateScheme, remove as deleteScheme } from "@/services/schemes.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner, Input } from "@/components/ui";
import type { Scheme } from "@/@types/api";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  eligibility: z.string().min(5, "Eligibility criteria is required"),
  benefits: z.string().min(5, "Benefits description is required"),
  documents_required: z.string().min(5, "Documents list is required"),
  department: z.string().min(3, "Department name is required"),
  type: z.string().min(3, "Scheme type category is required"),
  is_active: z.boolean(),
});

type SchemeFormValues = z.infer<typeof formSchema>;

export default function Schemes() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<SchemeFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      is_active: true
    }
  });

  useEffect(() => {
    async function loadSchemes() {
      try {
        setLoading(true);
        const res = await listSchemes();
        if (res.success && res.data) {
          setSchemes(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load schemes");
      } finally {
        setLoading(false);
      }
    }
    loadSchemes();
  }, []);

  const handleEditClick = (scheme: Scheme) => {
    setEditingScheme(scheme);
    setValue("name", scheme.name);
    setValue("description", scheme.description);
    setValue("eligibility", scheme.eligibility);
    setValue("benefits", scheme.benefits);
    setValue("documents_required", scheme.documents_required);
    setValue("department", scheme.department);
    setValue("type", scheme.type);
    setValue("is_active", scheme.is_active);
    setShowForm(true);
  };

  const handleCreateClick = () => {
    setEditingScheme(null);
    reset({
      name: "",
      description: "",
      eligibility: "",
      benefits: "",
      documents_required: "",
      department: "",
      type: "",
      is_active: true
    });
    setShowForm(true);
  };

  const handleFormSubmit = async (data: SchemeFormValues) => {
    try {
      setSubmitting(true);
      if (editingScheme) {
        // Edit flow
        const res = await updateScheme(editingScheme.id, {
          ...data,
          panchayat_id: editingScheme.panchayat_id
        });
        if (res.success && res.data) {
          setSchemes(prev => prev.map(s => s.id === editingScheme.id ? res.data! : s));
          toast.success("Scheme updated successfully (Mock)");
        }
      } else {
        // Create flow
        const res = await createScheme({
          ...data,
          panchayat_id: null
        });
        if (res.success && res.data) {
          setSchemes(prev => [res.data!, ...prev]);
          toast.success("New scheme added successfully (Mock)");
        }
      }
      setShowForm(false);
    } catch (err: any) {
      toast.error(err.message || "Failed to save scheme");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to remove this scheme?")) return;
    try {
      const res = await deleteScheme(id);
      if (res.success) {
        setSchemes(prev => prev.filter(s => s.id !== id));
        toast.success("Scheme deleted successfully (Mock)");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to delete scheme");
    }
  };

  return (
    <Page title="Government Schemes">
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Government Schemes Directory
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Manage public benefits, eligibility checks, and welfare schemes.
            </p>
          </div>
          <Button onClick={handleCreateClick}>
            Add New Scheme
          </Button>
        </div>

        {/* Scheme Form */}
        {showForm && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
              {editingScheme ? `Edit Scheme: ${editingScheme.name}` : "Create New Welfare Scheme"}
            </h2>
            <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Scheme Name"
                  placeholder="e.g. Pradhan Mantri Awas Yojana"
                  {...register("name")}
                  error={errors.name?.message}
                />
                <Input
                  label="Department"
                  placeholder="e.g. Ministry of Rural Development"
                  {...register("department")}
                  error={errors.department?.message}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Category / Type"
                  placeholder="e.g. Housing, Agriculture"
                  {...register("type")}
                  error={errors.type?.message}
                />
                <div className="flex items-center space-x-2 pt-8">
                  <input
                    type="checkbox"
                    id="is_active"
                    {...register("is_active")}
                    className="size-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="is_active" className="text-sm font-semibold text-gray-700 dark:text-dark-200">
                    Scheme is Active and Open for Applications
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  rows={3}
                  placeholder="Provide a detailed description of the scheme's goals..."
                  className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                />
                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Eligibility Criteria
                  </label>
                  <textarea
                    {...register("eligibility")}
                    rows={3}
                    placeholder="Who is eligible?"
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                  {errors.eligibility && <p className="text-xs text-red-500 mt-1">{errors.eligibility.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Benefits & Subsidy details
                  </label>
                  <textarea
                    {...register("benefits")}
                    rows={3}
                    placeholder="e.g. ₹1.2 Lakh cash subsidy"
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                  {errors.benefits && <p className="text-xs text-red-500 mt-1">{errors.benefits.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Required Documents (Comma separated)
                  </label>
                  <textarea
                    {...register("documents_required")}
                    rows={3}
                    placeholder="Aadhaar Card, Income Certificate, BPL Card"
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                  {errors.documents_required && <p className="text-xs text-red-500 mt-1">{errors.documents_required.message}</p>}
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <Button type="button" variant="outlined" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Saving..." : "Save Scheme"}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Schemes list */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : schemes.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No welfare schemes recorded. Use "Add New Scheme" to register.
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schemes.map((scheme) => (
              <Card key={scheme.id} className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-lg text-gray-800 dark:text-dark-100 leading-tight">
                      {scheme.name}
                    </h3>
                    <Badge color={scheme.is_active ? "success" : "neutral"} className="shrink-0 text-xs capitalize">
                      {scheme.is_active ? "active" : "inactive"}
                    </Badge>
                  </div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                    {scheme.type} | {scheme.department}
                  </span>
                  <p className="text-sm text-gray-600 dark:text-dark-300 line-clamp-3">
                    {scheme.description}
                  </p>

                  <div className="pt-2 grid grid-cols-1 gap-2 text-xs text-gray-500 dark:text-dark-400">
                    <div>
                      <span className="font-bold block uppercase text-[10px] text-gray-400">Eligibility</span>
                      <p className="line-clamp-1">{scheme.eligibility}</p>
                    </div>
                    <div>
                      <span className="font-bold block uppercase text-[10px] text-gray-400">Benefits</span>
                      <p className="line-clamp-1">{scheme.benefits}</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100 dark:border-dark-800">
                  <Button
                    variant="outlined"
                    className="h-8 px-3 text-xs"
                    onClick={() => handleEditClick(scheme)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    className="h-8 px-3 text-xs"
                    onClick={() => handleDelete(scheme.id)}
                  >
                    Remove
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}
