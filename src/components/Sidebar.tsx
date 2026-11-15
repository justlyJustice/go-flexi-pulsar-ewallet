import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BaggageClaim,
  File,
  DollarSign,
  Currency,
  LayoutDashboard,
  Wallet,
  SendHorizonal,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Wifi,
  CreditCard,
  FolderKanban,
  BadgeDollarSign,
  Users,
  ShieldCheck,
} from "lucide-react";
import { useAuthStore } from "../stores/authStore";
import { KycModal } from "./KycModal";
import { KYCStatus, UserTier } from "../types/user";

type NavSubItem = {
  path: string;
  icon: JSX.Element;
  label: string;
  isActive: boolean;
};

type SidebarNavItem = {
  path?: string | undefined;
  icon: JSX.Element;
  label: string;
  isActive?: boolean;
  type?: string | "dropdown";
  name?: string;
  isOpen?: boolean;
  toggle?: () => void;
  subItems?: NavSubItem[];
  onClick?: () => void;
  tier?: UserTier | UserTier[];
  requiredKYC?: KYCStatus;
};

const Sidebar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  const user = useAuthStore((store) => store.user);

  const location = useLocation();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const toggleDropdown = (dropdownName: string) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const billPaymentItems = [
    {
      path: "/bill-payment/airtime",
      icon: <Smartphone size={15} />,
      label: "Airtime",
      isActive: location.pathname === "/bill-payment/airtime",
    },
    {
      path: "/bill-payment/data",
      icon: <Wifi size={15} />,
      label: "Data",
      isActive: location.pathname === "/bill-payment/data",
    },
  ];

  const financialServicesItems = [
    {
      path: "/services/virtual-usd-card",
      icon: <CreditCard size={15} />,
      label: "USD Virtual Card",
      isActive: location.pathname === "/services/virtual-usd-card",
    },
  ];

  const addFundsItems = [
    {
      path: "/add-funds/naira",
      icon: <Currency size={15} />,
      label: "Fund Naira",
      isActive: location.pathname === "/add-funds/naira",
    },
    {
      path: "/add-funds/usd",
      icon: <DollarSign size={15} />,
      label: "Convert USD",
      isActive: location.pathname === "/add-funds/usd",
    },
  ];

  const navItems: SidebarNavItem[] = [
    {
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      isActive: location.pathname === "/dashboard",
    },
    {
      type: "dropdown",
      name: "addFunds",
      label: "Add Funds",
      icon: <Wallet size={20} />,
      isOpen: openDropdown === "addFunds",
      toggle: () => toggleDropdown("addFunds"),
      subItems: addFundsItems,
    },
    {
      path: "/transfer",
      requiredKYC: "verified",
      icon: <SendHorizonal size={20} />,
      label: "Transfer",
      isActive: location.pathname === "/transfer",
      tier: ["business", "merchant"],
    },
    {
      type: "dropdown",
      name: "billPayment",
      label: "Bill Payment",
      icon: <FolderKanban size={20} />,
      isOpen: openDropdown === "billPayment",
      toggle: () => toggleDropdown("billPayment"),
      subItems: billPaymentItems,
    },
    {
      type: "dropdown",
      name: "financialServices",
      label: "Financial Services",
      icon: <BadgeDollarSign size={20} />,
      isOpen: openDropdown === "financialServices",
      toggle: () => toggleDropdown("financialServices"),
      subItems: financialServicesItems,
      requiredKYC: "verified",
      tier: ["business", "merchant"],
    },
    {
      type: "dropdown",
      name: "documentation",
      label: "Documentation",
      icon: <File size={20} />,
      isOpen: openDropdown === "documentation",
      toggle: () => toggleDropdown("documentation"),
      subItems: [
        {
          path: "/documentation/verify",
          icon: <ShieldCheck size={15} />,
          label: "Verification",
          isActive: location.pathname === "/documentation/verify",
        },
        {
          path: "/documentation/claim",
          icon: <BaggageClaim size={15} />,
          label: "Claim",
          isActive: location.pathname === "/documentation/claim",
        },
      ],
      tier: "merchant",
      requiredKYC: "verified",
    },
    {
      path: "/beneficiaries",
      requiredKYC: "verified",
      icon: <Users size={20} />,
      label: "Beneficiaries",
      isActive: location.pathname === "/beneficiaries",
      // tier: ["", "", "merchant"],
    },
    {
      path: "/profile",
      icon: <User size={20} />,
      label: "Profile",
      isActive: location.pathname === "/profile",
    },
  ];

  const renderDropdown = (item: SidebarNavItem, isMobile: boolean = false) => {
    if (!item.subItems) return null;

    return (
      <div key={item.name} className="space-y-1">
        <button
          onClick={item.toggle}
          className={`flex items-center justify-between w-full ${
            isMobile ? "px-3 py-2" : "px-3 py-2"
          } rounded-lg transition-colors ${
            item.subItems.some((subItem: any) => subItem.isActive)
              ? "bg-primary-50 text-primary-700"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <div className="flex items-center">
            {item.icon}

            <span
              className={`${isMobile ? "ml-2" : "ml-1"} text-sm whitespace-nowrap`}
            >
              {item.label}
            </span>
          </div>
          {item.isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {item.isOpen && (
          <div className="ml-8 space-y-1">
            {item.subItems.map((subItem: NavSubItem, j: number) => (
              <NavLink
                key={j}
                to={subItem.path}
                onClick={isMobile ? closeMobileMenu : undefined}
                className={`flex items-center ${
                  isMobile ? "p-2" : "px-3 py-1"
                } rounded-lg transition-colors ${
                  subItem.isActive
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {subItem.icon}
                <span
                  className={`${isMobile ? "ml-2" : "ml-1"} text-sm whitespace-nowrap`}
                >
                  {subItem.label}
                </span>
              </NavLink>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <KycModal isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed left-4 z-20">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white shadow-md text-gray-700"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-10 lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-gray-900 opacity-50"
          onClick={closeMobileMenu}
        ></div>

        <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out">
          <div className="p-4">
            <nav className="mt-5">
              {navItems.map((item, i) => {
                if (item.tier && !item.tier.includes(user?.tier!)) {
                  return null;
                }

                if (item.requiredKYC && user?.isKYC !== item.requiredKYC) {
                  return null;
                }

                if (item.type === "dropdown") {
                  return renderDropdown(item, true);
                }

                return (
                  <NavLink
                    key={i}
                    to={item.path!}
                    onClick={() => {
                      closeMobileMenu();
                      item.onClick && item.onClick();
                    }}
                    className={() =>
                      `flex items-center p-2 rounded-lg transition-colors ${
                        item.isActive
                          ? "bg-primary-50 text-primary-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`
                    }
                  >
                    {item.icon}
                    <span className="ml-2 text-sm whitespace-nowrap">
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}

              <button
                onClick={() => {
                  logout();
                  closeMobileMenu();
                }}
                className="flex items-center w-full p-3 rounded-lg text-red-700 hover:bg-red-100 transition-colors mt-2"
              >
                <LogOut size={20} />
                <span className="ml-3 text-sm whitespace-nowrap">Logout</span>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-white border-r border-gray-200">
            <div className="flex-1 flex flex-col pt-3 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4 mb-3">
                <Wallet className="h-8 w-8 text-primary-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">
                  Rulsar
                </span>
              </div>

              <nav className="flex-1 px-1 space-y-1">
                {navItems.map((item, i) => {
                  if (item.tier && !item.tier.includes(user?.tier!)) {
                    return null;
                  }

                  if (item.requiredKYC && user?.isKYC !== item.requiredKYC) {
                    return null;
                  }

                  if (item.type === "dropdown") {
                    return renderDropdown(item);
                  }

                  return (
                    <NavLink
                      key={i}
                      to={item.path!}
                      onClick={() => item.onClick && item.onClick()}
                      className={() =>
                        `flex items-center px-3 py-2 rounded-lg transition-colors ${
                          item.isActive
                            ? "bg-primary-50 text-primary-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`
                      }
                    >
                      {item.icon}
                      <span className="ml-1 text-sm whitespace-nowrap">
                        {item.label}
                      </span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="flex-shrink-0 flex border-t border-gray-200 p-1">
              <button
                onClick={logout}
                className="flex items-center w-full px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <LogOut size={20} />
                <span className="ml-2 text-sm whitespace-nowrap">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
