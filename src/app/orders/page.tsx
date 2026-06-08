
// src/app/orders/page.tsx
//import { OrdersList } from '@/features/orders/components/orders-list';

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background border-b border-stroke px-4 py-3 z-10">
        <h1 className="text-lg font-bold text-primary text-center">
          لیست کارپردازی‌ها
        </h1>
      </header>

      {/* لیست کارت‌ها */}
      <section className="p-4">
        {/* OrdersList component placeholder */}
      </section>
    </main>
  );
}