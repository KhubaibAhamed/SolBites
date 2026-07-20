import PortalTopBar from "@/components/shared/PortalTopBar";
import PortalNav from "@/components/shared/PortalNav";
import FadeIn from "@/components/shared/FadeIn";
import MenuItemEditor from "@/components/chef-dashboard/MenuItemEditor";

// 4.3 Menu & Subscription Plan Manager
export default function ChefMenuPage() {
  return (
    <div className="min-h-screen bg-cream">
      <PortalTopBar role="chef" />
      <div className="flex flex-col md:flex-row px-6 md:px-12 py-8 gap-8">
        <PortalNav role="chef" />
        <main className="flex-1 max-w-2xl">
          <FadeIn>
            <h1 className="font-display text-2xl mb-6">Menu & subscription plans</h1>
            <div className="bg-white rounded-card border border-ink/10 p-6">
              <MenuItemEditor />
            </div>
          </FadeIn>
        </main>
      </div>
    </div>
  );
}
