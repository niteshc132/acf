import { Listbox } from "@headlessui/react";
import { useEffect, useRef, useState } from "react";
import { faCheck, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";

function useOuterClick(callback: any) {
  const callbackRef = useRef(); // initialize mutable ref, which stores callback
  const innerRef = useRef() as any; // returned to client, who marks "border" element

  // update cb on each render, so second useEffect has access to current value
  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
    function handleClick(e: any) {
      if (
        innerRef.current &&
        callbackRef.current &&
        !(innerRef.current as any).contains(e.target)
      )
        (callbackRef as any).current(e);
    }
  }, []); // no dependencies -> stable click listener

  return innerRef; // convenience for client (doesn't need to init ref himself)
}

export const ListBox = ({
  options,
  value,
  label,
  textCenter,
  multiple,
  onChange,
  suppressCloseOnSelect,
  dropIcon,
  border,
  subtitle,
}: {
  options: { id: string; name: string; icon?: any }[];
  value: string | string[] | undefined;
  multiple: boolean;
  textCenter?: boolean;
  dropIcon?: boolean;
  border?: boolean;
  subtitle?: string;
  label: string;
  onChange: (value: string | string[]) => void;
  suppressCloseOnSelect?: boolean;
}) => {
  const innerRef = useOuterClick(() => {
    setOpened(false);
  });
  const [opened, setOpened] = useState(false);
  return (
    <div ref={innerRef}>
      <Listbox
        value={value ?? (multiple ? [] : "")}
        onChange={onChange}
        multiple={multiple}
      >
        <Listbox.Button
          className={clsx(
            "w-full px-4 py-2 flex justify-between items-center text-center font-bold",
            border ? "border-black border-2" : "border-0",
            value ? "border-blue-400 border-2" : "",
          )}
          onClick={() => setOpened(!opened)}
        >
          <div
            className={clsx(
              textCenter ? "flex items-center w-full justify-center" : "",
            )}
          >
            {label}
          </div>
          {dropIcon && (
            <FontAwesomeIcon
              icon={faChevronDown}
              className="h-5 w-5 ml-3"
              aria-hidden="true"
            />
          )}
        </Listbox.Button>
        {opened && (
          <Listbox.Options
            as="div"
            static
            className="absolute z-30 top-12 bg-white shadow-2xl border left-0 flex flex-col min-w-[250px] p-2 font-normal w-full mt-2 text-[16px]"
          >
            {subtitle && (
              <span className="font-fraktion pl-2  text-[16px] text-black font-medium">
                {subtitle}
              </span>
            )}
            {options.map((t) => (
              <Listbox.Option
                as="div"
                key={t.id}
                value={t.id}
                onClick={() => !suppressCloseOnSelect && setOpened(false)}
                className="relative"
              >
                {({ active, selected }) => (
                  <>
                    <div
                      className={clsx(
                        "cursor-pointer pl-10 px-4 py-3 flex items-center",
                        active ? "bg-white text-black" : "bg-white text-black",
                      )}
                    >
                      {t.icon && (
                        <FontAwesomeIcon
                          icon={t.icon}
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                      )}
                      <div className="ml-2 capitalize">{t.name}</div>
                    </div>

                    <span className="absolute inset-y-0  left-0 flex items-center pl-2 text-blue-600">
                      <div className="bg-slate-200 p-1 h-6 w-6">
                        {selected && (
                          <FontAwesomeIcon
                            icon={faCheck}
                            className="h-5 w-5 pr-1 pb-1 text-[#68A5D9]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </span>
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        )}
      </Listbox>
    </div>
  );
};
