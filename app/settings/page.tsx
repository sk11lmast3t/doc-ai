import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Workspace Settings</h2>
        <p className="mt-2 text-slate-600">Adjust preferences for your account and workspace. These are placeholders for presentation.</p>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Notifications</div>
              <div className="text-sm text-slate-500">Receive email updates about processing and chat activity.</div>
            </div>
            <Button variant="outline" size="sm">Manage</Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">API Access</div>
              <div className="text-sm text-slate-500">Generate or revoke API keys for programmatic access.</div>
            </div>
            <Button variant="outline" size="sm">Manage</Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Billing</div>
              <div className="text-sm text-slate-500">Plan details and usage. Upgrade when you’re ready.</div>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
        </div>
      </div>
    </div>
  )
}