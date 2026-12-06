import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  ChevronDown,
  Download,
  BarChart3,
  Users,
  ShoppingCart,
  Settings,
  HelpCircle,
  MoreVertical,
} from 'lucide-react';
import { Badge, Breadcrumb, Button, Card, Pagination } from '../components';
import { AreaChart, BasicCard, DonutChart, GridLayout, SearchField, Sidebar } from '../patterns';
import { BrandLogo, ProfileImage } from '../misc';

const TRANSACTIONS = [
  { id: 'INV-2048', customer: 'Acme Studio', product: 'Team plan', date: 'Nov 30, 2026', status: 'Paid' as const, amount: '$249.00' },
  { id: 'INV-2047', customer: 'Northstar Labs', product: 'Pro plan', date: 'Nov 30, 2026', status: 'Paid' as const, amount: '$129.00' },
  { id: 'INV-2046', customer: 'Orbit Digital', product: 'Business plan', date: 'Nov 29, 2026', status: 'Pending' as const, amount: '$499.00' },
  { id: 'INV-2045', customer: 'Layers & Co.', product: 'Starter plan', date: 'Nov 29, 2026', status: 'Paid' as const, amount: '$89.00' },
  { id: 'INV-2044', customer: 'Forma Collective', product: 'Team plan', date: 'Nov 28, 2026', status: 'Paid' as const, amount: '$349.00' },
];

const REVENUE_DATA = [28.5, 22.8, 17.4, 15.6, 13.9, 11.8, 12.1, 15.2, 19.8, 23.4, 26.8, 30.2, 34.1];

const ACQUISITION_SLICES = [
  { label: 'Direct', value: 30, color: 'var(--cs-utility-blue-color)' },
  { label: 'Organic', value: 25, color: 'var(--cs-utility-orange-color)' },
  { label: 'Referral', value: 20, color: 'var(--cs-utility-red-color)' },
  { label: 'Social', value: 15, color: 'var(--cs-utility-yellow-color)' },
  { label: 'Email', value: 10, color: 'var(--cs-utility-green-color)' },
];

export const BusinessAnalyticsDashboard: React.FC = () => {
  const [nav, setNav] = useState('analytics');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filteredTx = TRANSACTIONS.filter(
    (t) =>
      t.customer.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="flex min-h-[820px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--cs-background-1)',
        borderColor: 'var(--cs-border-1)',
        borderRadius: 'var(--cs-radius-large)',
      }}
    >
      <Sidebar
        className="hidden lg:flex"
        brand={<BrandLogo name="DB Profile" />}
        activeId={nav}
        onSelect={setNav}
        items={[
          { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
          { id: 'customers', label: 'Customers', icon: <Users className="h-4 w-4" /> },
          { id: 'orders', label: 'Orders', icon: <ShoppingCart className="h-4 w-4" /> },
          { id: 'reports', label: 'Reports', icon: <Download className="h-4 w-4" /> },
        ]}
        footerItems={[
          { id: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
          { id: 'help', label: 'Help center', icon: <HelpCircle className="h-4 w-4" /> },
        ]}
        footer={
          <div className="flex items-center justify-between pt-2">
            <ProfileImage name="Daniel Johnson" role="Admin" src="./images/avatar-daniel.jpg" />
            <MoreVertical className="h-4 w-4" style={{ color: 'var(--cs-label-secondary)' }} />
          </div>
        }
      />

      <div className="flex-1 flex flex-col p-6 space-y-5 min-w-0">
        {/* Workspace bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb items={[{ label: 'Workspace' }, { label: 'Analytics' }]} />
          <div className="flex items-center gap-2.5">
            <SearchField value={search} onChange={setSearch} placeholder="Search dashboard" className="w-56" />
            <Button variant="secondary" iconOnly aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Overview heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="cs-type-h3" style={{ color: 'var(--cs-label-primary)' }}>Business overview</h1>
            <p className="text-[14px] mt-1" style={{ color: 'var(--cs-label-secondary)' }}>
              Track your revenue, understand your customers, and spot what&apos;s next.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              leadingIcon={<Calendar className="h-4 w-4" />}
              trailingIcon={<ChevronDown className="h-4 w-4" />}
            >
              Nov 1–30, 2026
            </Button>
            <Button variant="accent" leadingIcon={<Download className="h-4 w-4" />}>
              Export report
            </Button>
          </div>
        </div>

        {/* Key metrics */}
        <GridLayout columns={4} gap="md">
          <BasicCard title="Total revenue" metric="$128,430" trend="+12.8% vs last month" positive />
          <BasicCard title="Active customers" metric="8,549" trend="+8.2% vs last month" positive />
          <BasicCard title="Total orders" metric="2,846" trend="+6.4% vs last month" positive />
          <BasicCard title="Conversion rate" metric="3.62%" trend="+0.4 pp vs last month" positive />
        </GridLayout>

        {/* Analytics charts */}
        <GridLayout columns={2} gap="md">
          <Card>
            <div className="mb-3">
              <h2 className="cs-type-title-3" style={{ color: 'var(--cs-label-primary)' }}>Revenue trend</h2>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
                Weekly revenue ($k) · Sep 7–Nov 30
              </p>
            </div>
            <AreaChart data={REVENUE_DATA} />
            <p className="text-[12px] mt-3" style={{ color: 'var(--cs-label-primary)' }}>
              Revenue grew 12.8% compared with October.
            </p>
          </Card>

          <Card>
            <div className="mb-3">
              <h2 className="cs-type-title-3" style={{ color: 'var(--cs-label-primary)' }}>Customer acquisition</h2>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
                New customers by channel · November
              </p>
            </div>
            <div className="py-3">
              <DonutChart slices={ACQUISITION_SLICES} />
            </div>
          </Card>
        </GridLayout>

        {/* Recent transactions */}
        <Card>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="cs-type-title-3" style={{ color: 'var(--cs-label-primary)' }}>Recent transactions</h2>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--cs-label-secondary)' }}>
                A snapshot of your latest customer orders
              </p>
            </div>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--cs-border-1)', color: 'var(--cs-label-primary)' }}>
                  <th className="py-2.5 pr-4 font-semibold">Invoice</th>
                  <th className="py-2.5 pr-4 font-semibold">Customer</th>
                  <th className="py-2.5 pr-4 font-semibold">Product</th>
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredTx.map((tx) => (
                  <tr key={tx.id} className="border-b last:border-b-0" style={{ borderColor: 'var(--cs-border-1)' }}>
                    <td className="py-3.5 pr-4 tabular-nums" style={{ color: 'var(--cs-label-secondary)' }}>{tx.id}</td>
                    <td className="py-3.5 pr-4 font-semibold" style={{ color: 'var(--cs-label-primary)' }}>{tx.customer}</td>
                    <td className="py-3.5 pr-4" style={{ color: 'var(--cs-label-secondary)' }}>{tx.product}</td>
                    <td className="py-3.5 pr-4" style={{ color: 'var(--cs-label-secondary)' }}>{tx.date}</td>
                    <td className="py-3.5 pr-4">
                      <Badge tone={tx.status === 'Paid' ? 'green' : 'yellow'}>{tx.status}</Badge>
                    </td>
                    <td className="py-3.5 text-right font-semibold tabular-nums" style={{ color: 'var(--cs-label-primary)' }}>
                      {tx.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between pt-4 mt-2">
            <span className="text-[12px]" style={{ color: 'var(--cs-label-secondary)' }}>
              Showing 1–{filteredTx.length} of 2,846 orders
            </span>
            <Pagination page={page} totalPages={5} onPageChange={setPage} compact />
          </div>
        </Card>

        <div className="flex items-center justify-between text-[12px] pt-1" style={{ color: 'var(--cs-label-secondary)' }}>
          <span>Sample data · November 2026</span>
          <span>Last updated Nov 30, 2026</span>
        </div>
      </div>
    </div>
  );
};
