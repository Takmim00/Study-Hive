"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Check, ChevronDown, ShieldCheck, X } from "lucide-react";
import { Fragment, useEffect, useState } from "react";

const roles = ["student", "tutor", "admin"];

const UpdateUserModal = ({ setIsOpen, isOpen, role, updateRole }) => {
  const [selected, setSelected] = useState(role || "student");

  useEffect(() => {
    if (role) setSelected(role);
  }, [role]);

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => setIsOpen(false)}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#041046]/60 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md transform rounded-[28px] bg-[#FDFBF9] border border-[#EAE2D8] p-6 shadow-2xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-icebg text-royal-600 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <DialogTitle
                      as="h3"
                      className="font-display text-lg font-extrabold text-[#0C173B]"
                    >
                      Update User Role
                    </DialogTitle>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-cream text-[#6B7A99]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-2 w-full">
                  <Listbox value={selected} onChange={setSelected}>
                    <div className="relative">
                      <ListboxButton className="relative w-full cursor-pointer rounded-2xl bg-white border border-[#E2DCD2] py-3 pl-4 pr-10 text-left text-sm font-bold text-[#0C173B] capitalize focus:outline-none focus:ring-2 focus:ring-royal-500/30">
                        <span className="block truncate">{selected}</span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <ChevronDown className="h-4 w-4 text-[#7D89A3]" />
                        </span>
                      </ListboxButton>
                      <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <ListboxOptions className="absolute z-20 mt-1.5 max-h-60 w-full overflow-auto rounded-2xl bg-white border border-[#EAE2D8] py-1.5 text-sm shadow-xl focus:outline-none">
                          {roles.map((r) => (
                            <ListboxOption
                              key={r}
                              className="relative cursor-pointer select-none py-2.5 pl-10 pr-4 text-[#0C173B] capitalize data-[focus]:bg-icebg data-[focus]:text-royal-700 font-semibold"
                              value={r}
                            >
                              {({ selected: isSel }) => (
                                <>
                                  <span
                                    className={`block truncate ${
                                      isSel ? "font-extrabold" : "font-medium"
                                    }`}
                                  >
                                    {r}
                                  </span>
                                  {isSel && (
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-royal-600">
                                      <Check className="h-4 w-4" />
                                    </span>
                                  )}
                                </>
                              )}
                            </ListboxOption>
                          ))}
                        </ListboxOptions>
                      </Transition>
                    </div>
                  </Listbox>
                </div>

                <div className="mt-7 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-full border border-[#EAE2D8] text-xs font-bold text-[#5E6D8C] hover:bg-cream"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => updateRole(selected)}
                    className="px-5 py-2 rounded-full bg-royal-600 hover:bg-royal-700 text-white text-xs font-bold shadow-soft"
                  >
                    Update
                  </button>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default UpdateUserModal;
