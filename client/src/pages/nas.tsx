import NavigationHeader from "@/components/navigation-header";
import NasConfiguration from "@/components/nas-configuration";

export default function NasPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-6xl mx-auto p-6">
        <NasConfiguration />
      </main>
    </div>
  );
}