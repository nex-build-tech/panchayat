import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuthContext } from "@/app/contexts/auth/context";
import { list as listMeetings, create as createMeeting } from "@/services/gramSabha.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Badge, Spinner, Input } from "@/components/ui";
import type { GramSabhaMeeting } from "@/@types/api";

const statusColors: Record<string, "info" | "success" | "neutral"> = {
  scheduled: "info",
  completed: "success",
  cancelled: "neutral"
};

interface MeetingFormValues {
  title: string;
  date: string;
  time: string;
  venue: string;
  agenda: string;
  panchayat_id: number;
}

export default function GramSabha() {
  const { user } = useAuthContext();
  const [meetings, setMeetings] = useState<GramSabhaMeeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset } = useForm<MeetingFormValues>();

  const role = user?.role || "gp_admin";
  const panchayatId = role === "gp_admin" ? user?.panchayatId || 1 : 1;

  useEffect(() => {
    async function loadMeetings() {
      try {
        setLoading(true);
        const res = await listMeetings(role === "gp_admin" ? { panchayatId } : undefined);
        if (res.success && res.data) {
          setMeetings(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load meetings");
      } finally {
        setLoading(false);
      }
    }
    loadMeetings();
  }, [panchayatId, role]);

  const handleSchedule = async (data: MeetingFormValues) => {
    try {
      setSubmitting(true);
      const res = await createMeeting({
        title: data.title,
        date: data.date,
        time: data.time,
        venue: data.venue,
        agenda: data.agenda,
        panchayat_id: panchayatId
      });
      if (res.success && res.data) {
        setMeetings(prev => [res.data!, ...prev]);
        toast.success("Gram Sabha meeting scheduled successfully (Mock)");
        setShowAddForm(false);
        reset();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to schedule meeting");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Page title="Gram Sabha Meetings">
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Gram Sabha assemblies
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              Schedule official village meetings, outline agendas, and archive records.
            </p>
          </div>
          {role === "gp_admin" && (
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              {showAddForm ? "Cancel" : "Schedule Meeting"}
            </Button>
          )}
        </div>

        {/* Schedule Form */}
        {showAddForm && (
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100">
              Schedule New Assembly
            </h2>
            <form onSubmit={handleSubmit(handleSchedule)} className="space-y-4">
              <Input
                label="Meeting Title / Focus"
                placeholder="e.g. Special Gram Sabha for Drought Action plan"
                {...register("title", { required: true })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Date"
                  type="date"
                  {...register("date", { required: true })}
                />
                <Input
                  label="Time"
                  placeholder="e.g. 11:00 AM"
                  {...register("time", { required: true })}
                />
                <Input
                  label="Venue Location"
                  placeholder="e.g. Panchayat Bhawan Sabha Hall"
                  {...register("venue", { required: true })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                  Assembly Agenda Points
                </label>
                <textarea
                  {...register("agenda", { required: true })}
                  rows={4}
                  placeholder="Outline key topics to be discussed in the meeting..."
                  className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button type="button" variant="outlined" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Scheduling..." : "Schedule Sabha"}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Meetings List */}
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Spinner className="size-8 text-primary-500" />
          </div>
        ) : error ? (
          <div className="text-center p-6 text-red-500 font-medium">{error}</div>
        ) : meetings.length === 0 ? (
          <Card className="p-12 text-center text-gray-400">
            No assemblies scheduled yet.
          </Card>
        ) : (
          <div className="space-y-4">
            {meetings.map((meeting) => (
              <Card key={meeting.id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-dark-100">
                      {meeting.title}
                    </h3>
                    <span className="text-xs text-primary-600 dark:text-primary-400 font-semibold">
                      {meeting.panchayat_name}
                    </span>
                  </div>
                  <Badge color={statusColors[meeting.status]} className="capitalize">
                    {meeting.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-dark-300">
                  <div>
                    <span className="font-semibold block text-xs text-gray-400 uppercase">Date & Time</span>
                    {meeting.date} at {meeting.time}
                  </div>
                  <div>
                    <span className="font-semibold block text-xs text-gray-400 uppercase">Venue</span>
                    {meeting.venue}
                  </div>
                  {meeting.status === "completed" && (
                    <div>
                      <span className="font-semibold block text-xs text-gray-400 uppercase">Attendance</span>
                      {meeting.attendees_count} Citizens present
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-dark-900 p-4 rounded-lg">
                  <span className="font-bold text-xs text-gray-400 uppercase block mb-1">Agenda</span>
                  <p className="text-sm text-gray-700 dark:text-dark-200 leading-relaxed whitespace-pre-wrap">
                    {meeting.agenda}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}
