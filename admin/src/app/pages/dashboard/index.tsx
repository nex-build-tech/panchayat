import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { useAuthContext } from "@/app/contexts/auth/context";
import { getStats } from "@/services/dashboard.service";
import { Page } from "@/components/shared/Page";
import { Card, Button, Spinner } from "@/components/ui";
import type { DashboardStats, MonthlyData } from "@/@types/api";

export default function Dashboard() {
  const { user } = useAuthContext();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const role = user?.role || "gp_admin";

  useEffect(() => {
    async function loadStats() {
      try {
        setLoading(true);
        const res = await getStats(role);
        if (res.success && res.data) {
          setStats(res.data);
        } else {
          setError(res.message || "Failed to load dashboard data");
        }
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, [role]);

  if (loading) {
    return (
      <Page title="Dashboard">
        <div className="flex h-64 items-center justify-center">
          <Spinner className="size-8 text-primary-500" />
        </div>
      </Page>
    );
  }

  if (error || !stats) {
    return (
      <Page title="Dashboard">
        <div className="p-6 text-center text-error-600">
          <p className="font-semibold">Error: {error || "No dashboard data available"}</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </Page>
    );
  }

  // Setup charts
  const revenueChartOptions = {
    chart: {
      id: "revenue-chart",
      toolbar: { show: false },
    },
    colors: ["#3b82f6"],
    xaxis: {
      categories: stats.monthlyData?.map((d: MonthlyData) => d.month) || [],
    },
    stroke: {
      curve: "smooth" as const,
      width: 3,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [20, 100, 100],
      },
    },
  };

  const revenueChartSeries = [
    {
      name: "Revenue (₹)",
      data: stats.monthlyData?.map((d: MonthlyData) => d.revenue) || [],
    },
  ];

  const categoryChartOptions = {
    chart: {
      id: "category-chart",
    },
    colors: ["#ef4444", "#f59e0b", "#3b82f6", "#10b981", "#8b5cf6"],
    labels: stats.categoryData?.map((c: { category: string; count: number }) => c.category) || [],
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: "bottom" as const,
          },
        },
      },
    ],
  };

  const categoryChartSeries = stats.categoryData?.map((c: { category: string; count: number }) => c.count) || [];

  return (
    <Page title="Dashboard">
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-100">
              Welcome back, {user?.name}
            </h1>
            <p className="text-gray-500 dark:text-dark-300 text-sm">
              {role === "super_admin" 
                ? "Global monitoring view for all affiliated Gram Panchayats"
                : `GP Admin overview for ${user?.panchayatName || "Shivajinagar Gram Panchayat"}`}
            </p>
          </div>
          <div className="bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 font-semibold px-3 py-1 rounded-full text-xs">
            {role === "super_admin" ? "🔑 Super Admin Access" : "🏡 GP Admin Access"}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default group">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider group-hover:text-primary-500 transition-colors">Total Citizens</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-gray-800 dark:text-dark-100">{stats.totalCitizens.toLocaleString()}</span>
              <span className="text-xl bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg">👥</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Registered in directory</p>
          </Card>

          <Card className="p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default group">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider group-hover:text-red-500 transition-colors">Complaints</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-gray-800 dark:text-dark-100">{stats.totalComplaints}</span>
              <span className="text-red-500 text-sm font-semibold bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-md">{stats.openComplaints} Pending</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Resolved: {stats.resolvedComplaints}</p>
          </Card>

          <Card className="p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default group">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider group-hover:text-yellow-500 transition-colors">Certificates</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-gray-800 dark:text-dark-100">{stats.totalCertificates}</span>
              <span className="text-yellow-500 text-sm font-semibold bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md">{stats.pendingCertificates} Pending</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Applications processed</p>
          </Card>

          <Card className="p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default group">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider group-hover:text-green-500 transition-colors">Total Water Tax Collected</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-bold text-gray-800 dark:text-dark-100">₹{stats.totalRevenue.toLocaleString()}</span>
              <span className="text-xl bg-green-50 dark:bg-green-900/20 p-2 rounded-lg">💰</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Monthly intake: ₹{stats.monthlyRevenue.toLocaleString()}</p>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-5 hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100">Revenue Collections</h2>
              <span className="text-xs text-gray-400 bg-gray-100 dark:bg-dark-800 px-2 py-1 rounded-md">Last 6 Months</span>
            </div>
            <div className="h-80">
              <ReactApexChart
                options={revenueChartOptions}
                series={revenueChartSeries}
                type="area"
                height="100%"
              />
            </div>
          </Card>

          <Card className="p-5 hover:shadow-lg transition-all duration-300">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-dark-100 mb-4">Complaints Category Distribution</h2>
            <div className="h-80 flex items-center justify-center">
              {categoryChartSeries && categoryChartSeries.length > 0 ? (
                <ReactApexChart
                  options={categoryChartOptions}
                  series={categoryChartSeries}
                  type="donut"
                  width="100%"
                />
              ) : (
                <div className="flex flex-col items-center text-gray-400">
                  <span className="text-4xl mb-2">📊</span>
                  <p className="text-sm">No complaints data</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </Page>
  );
}
