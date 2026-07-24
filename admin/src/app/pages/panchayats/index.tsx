import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { list as listPanchayats, create as createPanchayat } from "@/services/panchayats.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner, Input } from "@/components/ui";
import type { Panchayat } from "@/@types/api";

const formSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  district: z.string().min(2, "District is required"),
  taluka: z.string().min(2, "Taluka is required"),
  state: z.string().min(2, "State is required"),
  population: z.number().min(1, "Population must be positive"),
  area: z.string().min(3, "Area is required (e.g. 10 sq km)"),
  pin_code: z.string().length(6, "Pin code must be exactly 6 digits"),
  address: z.string().min(5, "Address is required"),
  sarpanch_name: z.string().min(3, "Sarpanch name is required"),
  contact: z.string().min(10, "Contact must be a valid phone number"),
  email: z.string().email("Invalid email address"),
});

type PanchayatFormValues = z.infer<typeof formSchema>;

export default function PanchayatsList() {
  const [panchayats, setPanchayats] = useState<Panchayat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PanchayatFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: "Maharashtra"
    }
  });

  useEffect(() => {
    async function loadPanchayats() {
      try {
        setLoading(true);
        const res = await listPanchayats();
        if (res.success && res.data) {
          setPanchayats(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load panchayats");
      } finally {
        setLoading(false);
      }
    }
    loadPanchayats();
  }, []);

  const handleCreate = async (data: PanchayatFormValues) => {
    try {
      setSubmitting(true);
      const res = await createPanchayat(data);
      if (res.success && res.data) {
        setPanchayats(prev => [...prev, res.data!]);
        toast.success("Gram Panchayat registered successfully (Mock)");
        setShowAddForm(false);
        reset();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to register panchayat");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Page title="Gram Panchayats">
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Gram Panchayats
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Super Admin Directory of registered Gram Panchayats.
            </p>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? "Cancel" : "Register Panchayat"}
          </Button>
        </div>

        {/* Register Panchayat Form */}
        {showAddForm && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
              Register New Gram Panchayat
            </h2>
            <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Panchayat Name"
                  placeholder="e.g. Koregaon Gram Panchayat"
                  {...register("name")}
                  error={errors.name?.message}
                />
                <Input
                  label="Sarpanch Name"
                  placeholder="e.g. Babasaheb Patil"
                  {...register("sarpanch_name")}
                  error={errors.sarpanch_name?.message}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Taluka"
                    placeholder="e.g. Haveli"
                    {...register("taluka")}
                    error={errors.taluka?.message}
                  />
                </div>
                <div>
                  <Input
                    label="District"
                    placeholder="e.g. Pune"
                    {...register("district")}
                    error={errors.district?.message}
                  />
                </div>
                <div>
                  <Input
                    label="Pin Code"
                    placeholder="e.g. 411001"
                    {...register("pin_code")}
                    error={errors.pin_code?.message}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Population"
                  type="number"
                  placeholder="e.g. 4500"
                  {...register("population", { valueAsNumber: true })}
                  error={errors.population?.message}
                />
                <Input
                  label="Area Coverage"
                  placeholder="e.g. 12.5 sq km"
                  {...register("area")}
                  error={errors.area?.message}
                />
                <Input
                  label="State"
                  {...register("state")}
                  error={errors.state?.message}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Official Email"
                  placeholder="e.g. shivajinagar.gp@maharashtra.gov.in"
                  {...register("email")}
                  error={errors.email?.message}
                />
                <Input
                  label="Contact Phone"
                  placeholder="e.g. +91 98220 12345"
                  {...register("contact")}
                  error={errors.contact?.message}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                  Official Office Address
                </label>
                <textarea
                  {...register("address")}
                  rows={2}
                  placeholder="Enter full office physical address..."
                  className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                />
                {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>}
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <Button type="button" variant="outlined" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Registering..." : "Save Panchayat"}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Panchayats list */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : panchayats.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No panchayats registered in this CRM yet.
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {panchayats.map((p) => (
              <Card key={p.id} className="p-6 space-y-4">
                <div className="border-b pb-3 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-dark-100 leading-tight">
                      {p.name}
                    </h3>
                    <span className="text-xs text-gray-400 font-medium">
                      Taluka: {p.taluka} | District: {p.district}
                    </span>
                  </div>
                  <Badge color="info">#GP-{p.id}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 dark:text-dark-400">
                  <div>
                    <span className="font-bold uppercase text-[9px] text-gray-400">Sarpanch</span>
                    <p className="text-sm font-semibold text-gray-800 dark:text-dark-200">{p.sarpanch_name}</p>
                  </div>
                  <div>
                    <span className="font-bold uppercase text-[9px] text-gray-400">Population / Area</span>
                    <p className="text-sm font-semibold text-gray-800 dark:text-dark-200">{p.population} / {p.area}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-dark-800">
                  <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-semibold">
                    <span>👥 {p.citizen_count} Citizens</span>
                    <span>•</span>
                    <span className="text-red-500">⚠️ {p.open_complaints} Grievances</span>
                  </div>
                  <Link to={`/panchayats/${p.id}`}>
                    <Button variant="outlined" className="h-8 px-3 text-xs">
                      View Details
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}
