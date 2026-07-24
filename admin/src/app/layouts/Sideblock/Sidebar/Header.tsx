import { Link } from "react-router";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
// Local Imports
import Logo from "@/assets/appLogo.svg?react";
import { Button } from "@/components/ui";
import { useSidebarContext } from "@/app/contexts/sidebar/context";
// ----------------------------------------------------------------------
export function Header() {
  const { close } = useSidebarContext();
  return (
    <header className="relative flex h-[61px] shrink-0 items-center justify-between ltr:pl-6 ltr:pr-3 rtl:pl-3 rtl:pr-6">
      <div className="flex items-center justify-start gap-3 pt-3">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="size-9 text-primary-600 dark:text-primary-400" />
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-gray-900 dark:text-white leading-none">
              Smart<span className="text-primary-600 dark:text-primary-400">Panchayat</span>
            </span>
            <span className="text-[10px] font-semibold text-gray-400 dark:text-dark-300 uppercase tracking-widest leading-tight">
              Admin Portal
            </span>
          </div>
        </Link>
      </div>
      <div className="pt-5 xl:hidden">
        <Button
          onClick={close}
          variant="flat"
          isIcon
          className="size-6 rounded-full"
        >
          <ChevronLeftIcon className="size-5 rtl:rotate-180" />
        </Button>
      </div>
    </header>
  );
}