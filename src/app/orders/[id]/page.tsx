
import { OrderDetail } from '../../features/orders/components/order-detail';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-background">
      <OrderDetail orderId={id} />
    </main>
  );
}