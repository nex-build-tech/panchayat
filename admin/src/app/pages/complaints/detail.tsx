import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { getById as getComplaint, updateStatus } from "@/services/complaints.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner } from "@/components/ui";
import type { Complaint } from "@/@types/api";

const statusColors: Record<string, "info" | "warning" | "success" | "error"> = {
  open: "info",
  in_progress: "warning",
  resolved: "success",
  rejected: "error",
};

interface StatusFormValues {
  status: 'open' | 'in_progress' | 'resolved' | 'rejected';
  remark: string;
}

export default function ComplaintDetail() {
  const { id } = useParams<{ id: string }>();

  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, reset } = useForm<StatusFormValues>();

  useEffect(() => {
    async function loadComplaint() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await getComplaint(parseInt(id, 10));
        if (res.success && res.data) {
          setComplaint(res.data);
          reset({
            status: res.data.status,
            remark: res.data.remark || ""
          });
        }
      } catch (err: any) {
        setError(err.message || "Failed to load complaint detail");
      } finally {
        setLoading(false);
      }
    }
    loadComplaint();
  }, [id, reset]);

  const onSubmit = async (data: StatusFormValues) => {
    if (!id) return;
    try {
      setUpdating(true);
      const res = await updateStatus(parseInt(id, 10), data.status, data.remark);
      if (res.success && res.data) {
        setComplaint(res.data);
        toast.success("Complaint status updated successfully");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Page title="Complaint Detail">
        <div className="flex h-64 items-center justify-center">
          <Spinner className="size-8 text-primary-500" />
        </div>
      </Page>
    );
  }

  if (error || !complaint) {
    return (
      <Page title="Complaint Detail">
        <div className="p-6 text-center text-error-600">
          <p className="font-semibold">{error || "Complaint not found"}</p>
          <Link to="/complaints">
            <Button className="mt-4">Back to List</Button>
          </Link>
        </div>
      </Page>
    );
  }

  return (
    <Page title={`Complaint - ${complaint.reference_no}`}>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Link to="/complaints" className="hover:underline">Complaints</Link>
          <span>/</span>
          <span>{complaint.reference_no}</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Complaint Detail: {complaint.reference_no}
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm mt-1">
              Gram Panchayat: <span className="font-semibold">{complaint.panchayat_name}</span>
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge color={statusColors[complaint.status]} className="text-sm capitalize py-1 px-3">
              {complaint.status.replace("_", " ")}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Issue Description
              </h2>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Category</span>
                <span className="text-sm text-gray-700 dark:text-dark-200 capitalize font-medium">{complaint.category}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Description</span>
                <p className="text-sm text-gray-700 dark:text-dark-200 leading-relaxed bg-gray-50 dark:bg-dark-900 p-4 rounded-lg mt-1 border border-gray-100 dark:border-dark-800">
                  {complaint.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-400 font-semibold block uppercase">Location</span>
                  <span className="text-sm text-gray-700 dark:text-dark-200">{complaint.location || "N/A"}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-semibold block uppercase">GPS Coordinates</span>
                  <span className="text-sm text-gray-700 dark:text-dark-200">
                    {complaint.latitude && complaint.longitude 
                      ? `${complaint.latitude}, ${complaint.longitude}` 
                      : "Not available"}
                  </span>
                </div>
              </div>
            </Card>

            {/* Photo Attachment */}
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Photo Attachment
              </h2>
              {complaint.photo_url ? (
                <div className="mt-2 rounded-lg overflow-hidden border max-w-md bg-gray-100 dark:bg-dark-800">
                  <img
                    src={complaint.photo_url.startsWith("http") ? complaint.photo_url : `http://localhost:5000${complaint.photo_url}`}
                    alt="Complaint Evidence"
                    className="w-full h-auto object-cover max-h-96"
                    onError={(e) => {
                      // Fallback to placeholder on error
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=600&auto=format&fit=crop";
                    }}
                  />
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic">No photos attached with this complaint.</p>
              )}
            </Card>
          </div>

          {/* Sidebar - Citizen Detail and Action Form */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Citizen Information
              </h2>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Name</span>
                <span className="text-sm font-medium text-gray-800 dark:text-dark-100">{complaint.citizen_name}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Contact</span>
                <span className="text-sm text-gray-700 dark:text-dark-200">{complaint.citizen_mobile}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Filed On</span>
                <span className="text-sm text-gray-700 dark:text-dark-200">
                  {new Date(complaint.created_at).toLocaleString()}
                </span>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Update Status
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Status
                  </label>
                  <select
                    {...register("status")}
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Official Remark
                  </label>
                  <textarea
                    {...register("remark")}
                    rows={4}
                    placeholder="Enter action taken, investigation updates, or rejection reason..."
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={updating}>
                  {updating ? "Updating..." : "Save Changes"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </Page>
  );
}
