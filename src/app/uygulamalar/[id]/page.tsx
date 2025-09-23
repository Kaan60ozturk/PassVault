import { Header } from "@/components/header";
import { PasswordDetailView } from "@/components/password-detail-view";

export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <PasswordDetailView appId={params.id} />
      </main>
    </div>
  );
}
