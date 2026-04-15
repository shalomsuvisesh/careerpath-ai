import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Bell, CheckCircle2, Palette, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageWrapper } from "../components/PageWrapper";
import { useAuth } from "../hooks/useAuth";

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [progressReminders, setProgressReminders] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    toast.success("Settings saved successfully");
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="bg-background">
      <PageWrapper narrow>
        <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-8">
          Settings
        </h1>

        <div className="space-y-6">
          {/* Profile settings */}
          <Card className="shadow-card" data-ocid="settings.profile.card">
            <CardHeader>
              <CardTitle className="font-display text-base text-foreground flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" /> Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="settings-name">Display name</Label>
                <Input
                  id="settings-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-ocid="settings.name.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="settings-email">Email address</Label>
                <Input
                  id="settings-email"
                  value={user?.email ?? ""}
                  disabled
                  className="opacity-60 cursor-not-allowed"
                  data-ocid="settings.email.input"
                />
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed in this version.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="shadow-card" data-ocid="settings.notifications.card">
            <CardHeader>
              <CardTitle className="font-display text-base text-foreground flex items-center gap-2">
                <Bell className="w-4 h-4 text-accent" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Email notifications
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Receive updates about new career resources
                  </p>
                </div>
                <Switch
                  checked={emailNotifs}
                  onCheckedChange={setEmailNotifs}
                  data-ocid="settings.email_notifs.switch"
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Progress reminders
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Weekly nudges to keep your learning on track
                  </p>
                </div>
                <Switch
                  checked={progressReminders}
                  onCheckedChange={setProgressReminders}
                  data-ocid="settings.progress_reminders.switch"
                />
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="shadow-card" data-ocid="settings.appearance.card">
            <CardHeader>
              <CardTitle className="font-display text-base text-foreground flex items-center gap-2">
                <Palette className="w-4 h-4 text-warning" /> Appearance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Theme customization coming soon. Currently using the default
                light theme.
              </p>
            </CardContent>
          </Card>

          {/* Save */}
          <div className="flex justify-end">
            <Button
              onClick={handleSave}
              disabled={saved}
              data-ocid="settings.save.submit_button"
            >
              {saved ? (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Saved!
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </div>
      </PageWrapper>
    </div>
  );
}
