import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuthContext } from "@/app/contexts/auth/context";
import { list as listNotices, create as createNotice, remove as deleteNotice } from "@/services/notices.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner, Input } from "@/components/ui";
import type { Notice } from "@/@types/api";

const typeColors: Record<string, "neutral" | "error" | "warning" | "info"> = {
  general: "neutral",
  urgent: "error",
  tender: "warning",
  meeting: "info",
};

interface NoticeFormValues {
  title: string;
  body: string;
  type: 'general' | 'urgent' | 'tender' | 'meeting';
  panchayat_id: number;
  created_by: number;
}

export default function Notices() {
  const { user } = useAuthContext();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset } = useForm<NoticeFormValues>();

  const role = user?.role || "gp_admin";
  const panchayatId = role === "gp_admin" ? user?.panchayatId || 1 : 1; // Default to panchayat 1 for super admin notice creation

  useEffect(() => {
    async function loadNotices() {
      try {
        setLoading(true);
        // Super admins see notices for panchayat 1 by default, or all
        const res = await listNotices(role === "gp_admin" ? { panchayat_id: panchayatId } : undefined);
        if (res.success && res.data) {
          setNotices(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load notices");
      } finally {
        setLoading(false);
      }
    }
    loadNotices();
  }, [panchayatId, role]);

  const handleAddNotice = async (data: NoticeFormValues) => {
    try {
      setSubmitting(true);
      const res = await createNotice({
        title: data.title,
        body: data.body,
        type: data.type,
        panchayat_id: panchayatId,
        created_by: user?.id || 1,
        is_pinned: false
      });
      if (res.success && res.data) {
        setNotices(prev => [res.data!, ...prev]);
        toast.success("Notice posted successfully");
        setShowAddForm(false);
        reset();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to create notice");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;
    try {
      const res = await deleteNotice(id);
      if (res.success) {
        setNotices(prev => prev.filter(n => n.id !== id));
        toast.success("Notice deleted successfully");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to delete notice");
    }
  };

  return (
    <Page title="Notices & Announcements">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Notices & Announcements
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Publish village updates, notices, tenders, and public warnings.
            </p>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? "Cancel" : "Post Notice"}
          </Button>
        </div>

        {/* Post notice form */}
        {showAddForm && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100">
              Publish New Notice
            </h2>
            <form onSubmit={handleSubmit(handleAddNotice)} className="space-y-4">
              <Input
                label="Notice Title"
                placeholder="e.g. Scheduled Power Outage in Ward 2"
                {...register("title", { required: true })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    Notice Category
                  </label>
                  <select
                    {...register("type")}
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  >
                    <option value="general">General Announcement</option>
                    <option value="urgent">Urgent Alert</option>
                    <option value="tender">Public Tender</option>
                    <option value="meeting">Sabha / Meeting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                  Notice Content (Body)
                </label>
                <textarea
                  {...register("body", { required: true })}
                  rows={5}
                  placeholder="Enter detailed notice information..."
                  className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button type="button" variant="outlined" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Publishing..." : "Post Notice"}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Notices list */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : notices.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No notices published. Use "Post Notice" to create one.
          </Card>
        ) : (
          <div className="space-y-4">
            {notices.map((notice) => (
              <Card key={notice.id} className="p-6 space-y-4 relative border-l-4 border-l-primary-500">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-dark-100">
                        {notice.title}
                      </h3>
                      <Badge color={typeColors[notice.type]} className="capitalize text-xs">
                        {notice.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400">
                      Posted on {new Date(notice.created_at).toLocaleDateString()} | {notice.panchayat_name}
                    </p>
                  </div>
                  <Button
                    variant="outlined"
                    color="error"
                    className="h-8 px-3 text-xs"
                    onClick={() => handleDelete(notice.id)}
                  >
                    Delete
                  </Button>
                </div>
                <p className="text-sm text-gray-600 dark:text-dark-200 leading-relaxed whitespace-pre-wrap">
                  {notice.body}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}
