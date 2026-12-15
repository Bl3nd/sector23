import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/registry/sector23/ui/tabs";

export function TabsAnimated() {
  return (
    <Tabs defaultValue="overview" animated orientation="vertical">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="projects">Projects</TabsTab>
        <TabsTab value="settings">Settings</TabsTab>
        <TabsIndicator renderBeforeHydration />
      </TabsList>
      <div className="grid w-full max-w-md grid-cols-1">
        <TabsPanel value="overview">
          <div>
            <h3 className="font-medium text-foreground">Workspace overview</h3>
            <p className="mt-1 text-muted-foreground">
              Track recent deployments, active team members, and current usage across your
              workspace. asdfkjasdf opiasedf aklsdf asdfkljwerpo. asdfkljwaerfiapsdf.
            </p>
          </div>
        </TabsPanel>
        <TabsPanel value="projects">
          <div>
            <h3 className="font-medium text-foreground">Active projects</h3>
            <p className="mt-1 text-muted-foreground">
              Manage repositories, environment variables, and preview builds for each project.
            </p>
          </div>
        </TabsPanel>
        <TabsPanel value="settings">
          <div>
            <h3 className="font-medium text-foreground">Workspace settings</h3>
            <p className="mt-1 text-muted-foreground">
              Configure billing details, access permissions, and notification preferences.
            </p>
          </div>
        </TabsPanel>
      </div>
    </Tabs>
  );
}
