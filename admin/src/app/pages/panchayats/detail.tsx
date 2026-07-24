import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { toast } from "sonner";
import { getById as getPanchayat, getStats as getPanchayatStats, assignAdmin } from "@/services/panchayats.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Spinner } from "@/components/ui";
import type { Panchayat, PanchayatStats } from "@/@types/api";

export default function PanchayatDetail() {
  const { id } = useParams<{ id: string }>();
  const [panchayat, setPanchayat] = useState<Panchayat | null>(null);
  const [stats, setStats] = useState<PanchayatStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Assign GP Admin state
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    async function loadPanchayatData() {
      if (!id) return;
      try {
        setLoading(true);
        const [panchayatRes, statsRes] = await Promise.all([
          getPanchayat(parseInt(id, 10)),
          getPanchayatStats(parseInt(id, 10))
        ]);
        if (panchayatRes.success && panchayatRes.data) {
          setPanchayat(panchayatRes.data);
        }
        if (statsRes.success && statsRes.data) {
          setStats(statsRes.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load panchayat details");
      } finally {
        setLoading(false);
      }
    }
    loadPanchayatData();
  }, [id]);

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      setAssigning(true);
      // Mock GP admin user id 3
      const res = await assignAdmin(parseInt(id, 10), 3);
      if (res.success) {
        toast.success(`GP Admin (${adminEmail}) assigned successfully to this panchayat (Mock)`);
        setShowAssignModal(false);
        setAdminEmail("");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to assign admin");
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <Page title="Panchayat Detail">
        <div className="flex h-64 items-center justify-center">
          <Spinner className="size-8 text-primary-500" />
        </div>
      </Page>
    );
  }

  if (error || !panchayat) {
    return (
      <Page title="Panchayat Detail">
        <div className="p-6 text-center text-error-600">
          <p className="font-semibold">{error || "Panchayat not found"}</p>
          <Link to="/panchayats">
            <Button className="mt-4">Back to List</Button>
          </Link>
        </div>
      </Page>
    );
  }

  return (
    <Page title={panchayat.name}>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Link to="/panchayats" className="hover:underline">Panchayats</Link>
          <span>/</span>
          <span>{panchayat.name}</span>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              {panchayat.name}
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              District: {panchayat.district} | Taluka: {panchayat.taluka} | PIN: {panchayat.pin_code}
            </p>
          </div>
          <Button onClick={() => setShowAssignModal(true)}>
            Assign GP Admin
          </Button>
        </div>

        {/* Assign Modal */}
        {showAssignModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="p-6 max-w-md w-full space-y-4">
              <h2 className="text-lg font-bold text-gray-800 dark:text-dark-100">
                Assign GP Admin
              </h2>
              <p className="text-sm text-gray-500">
                Link a registered GP Admin user account to manage the daily operations and complaints of {panchayat.name}.
              </p>
              <form onSubmit={handleAssign} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1">
                    GP Admin Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="e.g. gpadmin@grampanchayat.gov.in"
                    className="w-full rounded-lg border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm p-2 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 dark:text-dark-200"
                  />
                </div>
                <div className="flex justify-end space-x-3 pt-2">
                  <Button type="button" variant="outlined" onClick={() => setShowAssignModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={assigning}>
                    {assigning ? "Assigning..." : "Confirm Assignment"}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card className="p-5">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block">Citizens Directory</span>
              <span className="text-2xl font-bold text-gray-800 dark:text-dark-100 block mt-2">{stats.total_citizens.toLocaleString()}</span>
              <span className="text-xs text-gray-400 mt-2 block">Active registrations</span>
            </Card>
            <Card className="p-5">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block">Total Complaints</span>
              <span className="text-2xl font-bold text-gray-800 dark:text-dark-100 block mt-2">{stats.total_complaints}</span>
              <span className="text-xs text-green-500 font-semibold mt-2 block">{stats.resolved_complaints} Resolved</span>
            </Card>
            <Card className="p-5">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block">Notices Published</span>
              <span className="text-2xl font-bold text-gray-800 dark:text-dark-100 block mt-2">{stats.total_notices}</span>
              <span className="text-xs text-gray-400 mt-2 block">Announcements on board</span>
            </Card>
            <Card className="p-5">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block">Tax Collection</span>
              <span className="text-2xl font-bold text-gray-800 dark:text-dark-100 block mt-2">₹{stats.total_collected.toLocaleString()}</span>
              <span className="text-xs text-gray-400 mt-2 block">Water tax revenue</span>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
              Office Details & Location
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Sarpanch Name</span>
                <span className="text-gray-800 dark:text-dark-200 font-medium">{panchayat.sarpanch_name}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Official Contact</span>
                <span className="text-gray-800 dark:text-dark-200">{panchayat.contact}</span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-gray-400 font-semibold block uppercase">Official Email</span>
                <span className="text-gray-800 dark:text-dark-200">{panchayat.email}</span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-gray-400 font-semibold block uppercase">Panchayat Office Address</span>
                <p className="text-gray-700 dark:text-dark-300 mt-1 bg-gray-50 dark:bg-dark-900 p-3 rounded border">
                  {panchayat.address}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 border-b pb-2">
              Geographics
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">District</span>
                <span className="text-gray-800 dark:text-dark-200">{panchayat.district}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Taluka / Block</span>
                <span className="text-gray-800 dark:text-dark-200">{panchayat.taluka}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 font-semibold block uppercase">Area Coverage</span>
                <span className="text-gray-800 dark:text-dark-200">{panchayat.area}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Page>
  );
}
