import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/registry/sector23/ui/tabs";

export function TabsTabDisabled() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="projects" disabled>
          Projects
        </TabsTab>
        <TabsTab value="settings">Settings</TabsTab>
        <TabsIndicator renderBeforeHydration />
      </TabsList>
      <div className="grid min-h-24 w-full max-w-md grid-cols-1">
        <TabsPanel value="overview">
          <h3 className="font-medium text-foreground">Workspace overview</h3>
          <p className="mt-1 text-muted-foreground">
            Track recent deployments, active team members, and current usage across your workspace.
          </p>
        </TabsPanel>
        <TabsPanel value="projects">
          <h3 className="font-medium text-foreground">Active projects</h3>
          <p className="mt-1 text-muted-foreground">
            Manage repositories, environment variables, and preview builds for each project.
          </p>
        </TabsPanel>
        <TabsPanel value="settings">
          <h3 className="font-medium text-foreground">Workspace settings</h3>
          <p className="mt-1 text-muted-foreground">
            Configure billing details, access permissions, and notification preferences.
          </p>
        </TabsPanel>
      </div>
    </Tabs>
  );
}
