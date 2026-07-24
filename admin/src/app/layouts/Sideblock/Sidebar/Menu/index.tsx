// Import Dependencies
import { useLocation } from "react-router";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import SimpleBar from "simplebar-react";

// Local Imports
import { useDidUpdate } from "@/hooks";
import { navigation } from "@/app/navigation";
import { useAuthContext } from "@/app/contexts/auth/context";
import { Accordion } from "@/components/ui";
import { isRouteActive } from "@/utils/isRouteActive";
import { type NavigationTree } from "@/@types/navigation";
import { Group } from "./Group";

// ----------------------------------------------------------------------

function toSideblockGroups(items: NavigationTree[]): NavigationTree[] {
  const groups = items.filter((item) => item.childs && item.childs.length > 0);
  const flatItems = items.filter((item) => !item.childs?.length);

  if (flatItems.length > 0) {
    groups.push({
      id: "main",
      type: "group",
      title: "Main Menu",
      childs: flatItems,
    });
  }

  return groups;
}

export function Menu() {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement | null>(null);
  const { user } = useAuthContext();

  const sideblockGroups = useMemo(() => {
    const role = user?.role || "gp_admin";
    const filtered = navigation.filter(
      (item) => !item.allowedRoles || item.allowedRoles.includes(role),
    );
    return toSideblockGroups(filtered);
  }, [user]);

  const activeGroup = sideblockGroups.find((item) => {
    if (item.path && isRouteActive(item.path, pathname)) return true;
    return item.childs?.some(
      (child) => child.path && isRouteActive(child.path, pathname),
    );
  });

  const activeCollapsible = activeGroup?.childs?.find((item) => {
    if (item.path) return isRouteActive(item.path, pathname);
  });

  const [expanded, setExpanded] = useState<string | null>(
    activeCollapsible?.path || null,
  );

  useDidUpdate(() => {
    if (activeCollapsible?.path !== expanded)
      setExpanded(activeCollapsible?.path || null);
  }, [activeCollapsible?.path]);

  useLayoutEffect(() => {
    const activeItem = ref.current?.querySelector("[data-menu-active=true]");
    activeItem?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <SimpleBar
      scrollableNodeProps={{ ref }}
      className="h-full overflow-x-hidden pb-6"
    >
      <Accordion value={expanded} onChange={setExpanded} className="space-y-1">
        {sideblockGroups.map((nav) => (
          <Group key={nav.id} data={nav} />
        ))}
      </Accordion>
    </SimpleBar>
  );
}
