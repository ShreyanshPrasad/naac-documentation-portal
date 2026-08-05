import { AppearanceSettings } from "@/components/settings/appearance-settings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { H1, Lead } from "@/components/ui/typography";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <H1>Settings</H1>
        <Lead>Preferences for how the portal looks and behaves.</Lead>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Choose a theme, or follow your system setting.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AppearanceSettings />
        </CardContent>
      </Card>
    </div>
  );
}
