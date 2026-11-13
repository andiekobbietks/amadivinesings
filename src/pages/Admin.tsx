import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { LogOut, FileText, Briefcase, Share2, Inbox } from "lucide-react";
import ContentEditor from "@/components/admin/ContentEditor";
import ServicesManager from "@/components/admin/ServicesManager";
import EmbedsManager from "@/components/admin/EmbedsManager";
import SubmissionsViewer from "@/components/admin/SubmissionsViewer";

const tabs = [
  { id: "content", label: "Content", icon: FileText },
  { id: "services", label: "Services", icon: Briefcase },
  { id: "embeds", label: "Social Embeds", icon: Share2 },
  { id: "submissions", label: "Submissions", icon: Inbox },
] as const;

type TabId = (typeof tabs)[number]["id"];

const Admin = () => {
  const [activeTab, setActiveTab] = useState<TabId>("content");
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card p-6 flex flex-col">
        <h1 className="font-display text-xl font-bold text-gold-gradient mb-8">Amadivine Admin</h1>
        <nav className="flex-1 space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded font-body text-sm transition-colors ${
                activeTab === t.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </nav>
        <Button variant="ghost" onClick={signOut} className="justify-start gap-2 text-muted-foreground">
          <LogOut size={16} /> Sign Out
        </Button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        {activeTab === "content" && <ContentEditor />}
        {activeTab === "services" && <ServicesManager />}
        {activeTab === "embeds" && <EmbedsManager />}
        {activeTab === "submissions" && <SubmissionsViewer />}
      </main>
    </div>
  );
};

export default Admin;
