
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartHandshake,
  CalendarDays,
  PlusCircle,
  Settings,
  CalendarCheck,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const router = useRouter();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [imageError, setImageError] = useState(false);

  const profileMenuRef = useRef(null);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    setImageError(false);
  }, [user?.image]);

  // Close profile dropdown on outside click or Escape key
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleOutsideClick = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isDropdownOpen]);

  const dashboardLinks = [
    {
      name: "Create Event",
      href: "/dashboard/create-event",
      icon: PlusCircle,
    },
    {
      name: "Manage Events",
      href: "/dashboard/manage-events",
      icon: Settings,
    },
    {
      name: "Joined Events",
      href: "/dashboard/joined-events",
      icon: CalendarCheck,
    },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await authClient.signOut();

      closeMenu();

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const ProfileImage = ({ size = "h-10 w-10" }) => {
    if (user?.image && !imageError) {
      return (
        <img
          src={user.image}
          alt={user.name || "Profile"}
          onError={() => setImageError(true)}
          className={`${size} rounded-full border-2 border-emerald-200 object-cover dark:border-emerald-800`}
        />
      );
    }

    return (
      <div
        className={`${size} flex items-center justify-center rounded-full bg-emerald-600 font-bold text-white`}
      >
        {user?.name?.charAt(0)?.toUpperCase() || "U"}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-[#131312]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <HeartHandshake size={25} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Hermione
            </h1>

            <p className="text-[10px] font-medium tracking-wider text-emerald-600">
              SOCIAL DEVELOPMENT EVENTS
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/upcoming-events"
            onClick={closeMenu}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-emerald-600 dark:text-gray-200 dark:hover:text-emerald-400"
          >
            <CalendarDays size={17} />
            Upcoming Events
          </Link>
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle />

          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
          ) : user ? (
            <>
              {/* Profile Dropdown */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full p-0.5 transition hover:opacity-80"
                  aria-label="Open profile menu"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                  title={user.name || "My Profile"}
                >
                  <ProfileImage />

                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* User Profile Dropdown */}
                {isDropdownOpen && (
                  <div className="absolute right-0 top-14 w-60 rounded-xl border border-gray-200 bg-white p-2 shadow-xl dark:border-gray-700 dark:bg-[#131312]">
                    <div className="border-b border-gray-100 px-3 py-3 dark:border-gray-800">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {user.email}
                      </p>
                    </div>

                    <div className="py-2">
                      {dashboardLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeMenu}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition hover:bg-emerald-50 hover:text-emerald-700 dark:text-gray-200 dark:hover:bg-gray-800"
                          >
                            <Icon size={18} />
                            {item.name}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Dropdown Logout */}
                    <div className="border-t border-gray-100 pt-2 dark:border-gray-800">
                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#019867] transition hover:bg-[#019867]/10 disabled:opacity-50"
                      >
                        <LogOut size={18} />
                        {isLoggingOut ? "Logging out..." : "Logout"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex items-center gap-2 rounded-lg bg-[#019867] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#017d55] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut size={17} />
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={closeMenu}
              className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-[#131312] md:hidden">
          <div className="flex flex-col gap-3">
            {/* Mobile Theme Toggle */}
            <div className="flex items-center justify-between rounded-lg px-3 py-2">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                Change Theme
              </span>

              <ThemeToggle />
            </div>

            <Link
              href="/upcoming-events"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-emerald-50 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <CalendarDays size={19} />
              Upcoming Events
            </Link>

            {!isPending && user && (
              <>
                {/* Mobile User Profile */}
                <div className="flex items-center gap-3 border-y border-gray-100 py-4 dark:border-gray-800">
                  <ProfileImage size="h-11 w-11" />

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {user.name}
                    </p>

                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>
                  </div>
                </div>

                {dashboardLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-emerald-50 dark:text-gray-200 dark:hover:bg-gray-800"
                    >
                      <Icon size={19} />
                      {item.name}
                    </Link>
                  );
                })}

                {/* Mobile Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-[#019867] transition hover:bg-[#019867]/10 disabled:opacity-50"
                >
                  <LogOut size={19} />
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            )}

            {!isPending && !user && (
              <Link
                href="/login"
                onClick={closeMenu}
                className="rounded-lg bg-emerald-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
