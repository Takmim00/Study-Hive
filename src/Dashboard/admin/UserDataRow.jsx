"use client";

import { Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import UserAvatar from "../../components/shared/UserAvatar";
import useAxiosSecure from "../../hook/useAxiosSecure";
import UpdateUserModal from "../../modal/UpdateUserModal";

const UserDataRow = ({ userData, refetch }) => {
  const axiosSecure = useAxiosSecure();
  const [isOpen, setIsOpen] = useState(false);
  const { name, role, email, photo, photoURL } = userData || {};

  const updateRole = async (selectedRole) => {
    if (role === selectedRole) {
      setIsOpen(false);
      return;
    }
    try {
      await axiosSecure.patch(`/user/role/${encodeURIComponent(email)}`, {
        role: selectedRole,
      });
      refetch();
      toast.success(`Role updated to ${selectedRole}!`);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to update role.");
    } finally {
      setIsOpen(false);
    }
  };

  const roleBadge =
    role === "admin"
      ? "bg-[#0C173B] text-white"
      : role === "tutor"
      ? "bg-icebg text-royal-700 border border-[#DCE8FA]"
      : "bg-[#FDF0DC] text-[#B86A00]";

  return (
    <tr className="hover:bg-cream/40 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <UserAvatar
            src={photo || photoURL}
            name={name}
            email={email}
            sizeClass="w-10 h-10"
            textClass="text-xs"
          />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[#0C173B] truncate max-w-[200px]">
              {name || "StudyHive Member"}
            </p>
            <p className="text-xs text-[#6B7A99] truncate max-w-[220px]">
              {email}
            </p>
          </div>
        </div>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize ${roleBadge}`}
        >
          {role || "student"}
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Active
        </span>
      </td>

      <td className="px-6 py-4 whitespace-nowrap text-right">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold shadow-soft transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Update Role
        </button>

        <UpdateUserModal
          role={role}
          updateRole={updateRole}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </td>
    </tr>
  );
};

export default UserDataRow;
