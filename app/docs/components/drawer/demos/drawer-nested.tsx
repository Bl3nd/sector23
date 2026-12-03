import { Button } from "@/registry/sector23/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@/registry/sector23/ui/drawer";

export function DrawerNested() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Account</DrawerTrigger>
      <DrawerPortal>
        <DrawerBackdrop />
        <DrawerViewport>
          <DrawerPopup>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Account</DrawerTitle>
                <DrawerDescription>
                  Manage your profile details, security preferences, and active sessions.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <div>
                  <Drawer>
                    <DrawerTrigger render={<Button variant="outline" />}>
                      Security settings
                    </DrawerTrigger>
                    <DrawerPortal>
                      <DrawerViewport>
                        <DrawerPopup>
                          <DrawerContent>
                            <DrawerHeader>
                              <DrawerTitle>Security</DrawerTitle>
                              <DrawerDescription>
                                Review sign-in methods, two-factor authentication, and connected
                                devices.
                              </DrawerDescription>
                            </DrawerHeader>
                            <DrawerFooter>
                              <div>
                                <Drawer>
                                  <DrawerTrigger render={<Button variant="outline" />}>
                                    Active devices
                                  </DrawerTrigger>
                                  <DrawerPortal>
                                    <DrawerViewport>
                                      <DrawerPopup>
                                        <DrawerContent>
                                          <DrawerHeader>
                                            <DrawerTitle>Active devices</DrawerTitle>
                                            <DrawerDescription>
                                              Devices currently signed in to your account.
                                            </DrawerDescription>
                                          </DrawerHeader>
                                          <div className="divide-y divide-border rounded-md border border-border text-sm">
                                            <div className="flex items-center justify-between px-3 py-2">
                                              <span className="font-medium">MacBook Pro</span>
                                              <span className="text-muted-foreground">
                                                Active now
                                              </span>
                                            </div>
                                            <div className="flex items-center justify-between px-3 py-2">
                                              <span className="font-medium">iPhone 16 Pro</span>
                                              <span className="text-muted-foreground">
                                                2 hours ago
                                              </span>
                                            </div>
                                            <div className="flex items-center justify-between px-3 py-2">
                                              <span className="font-medium">iPad Air</span>
                                              <span className="text-muted-foreground">
                                                3 days ago
                                              </span>
                                            </div>
                                          </div>
                                          <DrawerFooter>
                                            <DrawerClose render={<Button variant="outline" />}>
                                              Close
                                            </DrawerClose>
                                          </DrawerFooter>
                                        </DrawerContent>
                                      </DrawerPopup>
                                    </DrawerViewport>
                                  </DrawerPortal>
                                </Drawer>
                              </div>

                              <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
                            </DrawerFooter>
                          </DrawerContent>
                        </DrawerPopup>
                      </DrawerViewport>
                    </DrawerPortal>
                  </Drawer>
                </div>

                <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </DrawerPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}
