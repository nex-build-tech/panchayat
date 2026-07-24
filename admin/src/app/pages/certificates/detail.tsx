import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { getById as getCertificate, updateStatus } from "@/services/certificates.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner, Input } from "@/components/ui";
import type { Certificate } from "@/@types/api";

const steps = ["pending", "under_review", "approved", "ready"];

const statusColors: Record<string, "neutral" | "info" | "success" | "error"> = {
  pending: "neutral",
  under_review: "info",
  approved: "success",
  rejected: "error",
  ready: "success",
};

interface StatusFormValues {
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'ready';
  remark: string;
  pdfUrl?: string;
}

export default function CertificateDetail() {
  const { id } = useParams<{ id: string }>();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, reset, watch } = useForm<StatusFormValues>();
  const currentStatus = watch("status");

  useEffect(() => {
    async function loadCertificate() {
      if (!id) return;
      try {
        setLoading(true);
        const res = await getCertificate(parseInt(id, 10));
        if (res.success && res.data) {
          setCertificate(res.data);
          reset({
            status: res.data.status,
            remark: res.data.remark || "",
            pdfUrl: res.data.pdf_url || ""
          });
        }
      } catch (err: any) {
        setError(err.message || "Failed to load certificate application");
      } finally {
        setLoading(false);
      }
    }
    loadCertificate();
  }, [id, reset]);

  const onSubmit = async (data: StatusFormValues) => {
    if (!id) return;
    try {
      setUpdating(true);
      const res = await updateStatus(parseInt(id, 10), data.status, data.remark, data.pdfUrl);
      if (res.success && res.data) {
        setCertificate(res.data);
        toast.success("Certificate status updated successfully");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to update certificate status");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Page title="Certificate Application">
        <div className="flex h-64 items-center justify-center">
          <Spinner className="size-8 text-primary-500" />
        </div>
      </Page>
    );
  }

  if (error || !certificate) {
    return (
      <Page title="Certificate Application">
        <div className="p-6 text-center text-error-600">
          <p className="font-semibold">{error || "Application not found"}</p>
          <Link to="/certificates">
            <Button className="mt-4">Back to List</Button>
          </Link>
        </div>
      </Page>
    );
  }

  const activeStepIndex = steps.indexOf(certificate.status);

  return (
    <Page title={`Certificate - ${certificate.reference_no}`}>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Link to="/certificates" className="hover:underline">Certificates</Link>
          <span>/</span>
          <span>{certificate.reference_no}</span>
        </div>

        {/* Stepper Pipeline */}
        {certificate.status !== "rejected" && (
          <Card className="p-6">
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 dark:bg-dark-700 -translate-y-1/2 z-0" />
              {steps.map((step, idx) => {
                const isPassed = idx <= activeStepIndex;
                const isActive = idx === activeStepIndex;
                return (
                  <div key={step} className="flex flex-col items-center z-10 relative bg-white dark:bg-dark-750 px-4">
                    <div
                      className={`size-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                        isPassed
                          ? "bg-primary-600 border-primary-600 text-white"
                          : "bg-gray-100 border-gray-300 dark:bg-dark-900 dark:border-dark-600 text-gray-500"
                      } ${isActive ? "ring-4 ring-primary-100 dark:ring-primary-950" : ""}`}
                    >
                      {idx + 1}
                    </div>
                    <span className="text-xs font-semibold capitalize mt-2 text-gray-500 dark:text-dark-300">
                      {step.replace("_", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Certificate: {certificate.reference_no}
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm mt-1">
              Gram Panchayat: <span className="font-semibold">{certificate.panchayat_name}</span>
            </p>
          </div>
          <Badge color={statusColors[certificate.status]} className="text-sm capitalize py-1 px-3">
            {certificate.status.replace("_", " ")}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Details */}
          <div className="md:col-span-2 space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Application details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-400 font-semibold block uppercase">Type</span>
                  <span className="text-sm text-gray-700 dark:text-dark-200 capitalize font-semibold">{certificate.type} Certificate</span>
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-semibold block uppercase">Applicant Name</span>
                  <span className="text-sm text-gray-700 dark:text-dark-200 font-medium">{certificate.applicant_name}</span>
                </div>
              </div>

              {/* Dynamic JSON Fields */}
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-dark-800">
                <span className="text-xs text-gray-400 font-semibold block uppercase mb-2">Submitted verification data</span>
                {certificate.details && typeof certificate.details === "object" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 dark:bg-dark-900 p-4 rounded-lg border">
                    {Object.entries(certificate.details).map(([key, val]) => (
                      <div key={key}>
                        <span className="text-xs text-gray-400 font-medium capitalize">{key.replace("_", " ")}</span>
                        <p className="text-sm text-gray-800 dark:text-dark-100 font-semibold">{String(val)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No additional custom fields submitted.</p>
                )}
              </div>
            </Card>

            {/* Issued File Preview / Link */}
            {certificate.pdf_url && (
              <Card className="p-6 space-y-4">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                  Issued Document
                </h2>
                <div className="flex items-center justify-between p-3 bg-success-50 dark:bg-success-950/20 text-success-800 dark:text-success-300 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">📄</span>
                    <span className="text-sm font-semibold truncate max-w-xs">{certificate.pdf_url.split("/").pop()}</span>
                  </div>
                  <a href={certificate.pdf_url} target="_blank" rel="noreferrer">
                    <Button variant="outlined" color="success" className="h-8 px-3 text-xs">Download PDF</Button>
                  </a>
                </div>
              </Card>
            )}
          </div>

          {/* Action Form */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Citizen Account
              </h2>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Submitted By</span>
                <span className="text-sm text-gray-800 dark:text-dark-100">{certificate.citizen_name}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Timestamp</span>
                <span className="text-sm text-gray-700 dark:text-dark-200">
                  {new Date(certificate.created_at).toLocaleString()}
                </span>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
                Update Pipeline Status
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Pipeline Stage
                  </label>
                  <select
                    {...register("status")}
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  >
                    <option value="pending">Pending</option>
                    <option value="under_review">Under Review</option>
                    <option value="approved">Approved</option>
                    <option value="ready">Ready (Issue Certificate)</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* If approved or ready, prompt for PDF URL */}
                {(currentStatus === "approved" || currentStatus === "ready") && (
                  <Input
                    label="Signed PDF Document URL"
                    placeholder="e.g., /uploads/certs/birth_123.pdf"
                    {...register("pdfUrl")}
                  />
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Official Comments / Remarks
                  </label>
                  <textarea
                    {...register("remark")}
                    rows={3}
                    placeholder="Enter approval details, reference notes, or missing document list if rejecting..."
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={updating}>
                  {updating ? "Saving Changes..." : "Update Pipeline State"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </Page>
  );
}
