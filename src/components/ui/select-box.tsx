"use client";

import dynamic from "next/dynamic";
import type {
  Props as ReactSelectProps,
  SingleValue,
  GroupBase,
} from "react-select";
import { dictionary } from "@/translations/en";

export type SelectBoxOptionProps = {
  value: string;
  label: string;
};

type Option = SelectBoxOptionProps;
type Group = GroupBase<Option>;

const Select = dynamic<ReactSelectProps<Option, false, Group>>(
  () => import("react-select"),
  {
    ssr: false,
  }
);

interface SelectBoxProps {
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  disabled?: boolean;
  hasError?: boolean;
  isClearable?: boolean;
  isSearchable?: boolean;
  menuPlacement?: "auto" | "top" | "bottom";
}

export function SelectBox({
  options,
  value,
  onChange,
  hasError,
}: SelectBoxProps) {
  const handleChange = (selected: SingleValue<Option>) => {
    onChange(selected?.value ?? "");
  };

  return (
    <div>
      <Select
        options={options}
        value={options.find((o) => o.value === value) ?? null}
        onChange={handleChange}
        placeholder="Select service"
        className="w-full"
        classNamePrefix="select"
        isClearable={false}
        isSearchable={true}
        styles={{
          control: (base, state) => ({
            ...base,
            width: "100%",
            minHeight: 36,
            borderRadius: 8,
            borderColor: hasError
              ? "red"
              : state.isFocused
              ? "#60A5FA"
              : "#D1D5DB",
            boxShadow: state.isFocused ? "0 0 0 2px #60A5FA" : "none",
            maxWidth: 400,
          }),
          singleValue: (base) => ({
            ...base,
            textAlign: "left",
            color: "#000",
          }),
          placeholder: (base) => ({
            ...base,
            textAlign: "left",
            color: "#9CA3AF",
          }),
          option: (base, state) => ({
            ...base,
            textAlign: "left",
            backgroundColor: state.isSelected
              ? "#3B82F6"
              : state.isFocused
              ? "#DBEAFE"
              : "#fff",
            color: state.isSelected ? "#fff" : "#000",
            padding: "0.5rem 1rem",
          }),
          menu: (base) => ({
            ...base,
            width: "100%",
            borderRadius: 8,
            marginTop: 4,
            zIndex: 50,
          }),
        }}
      />

      {hasError && (
        <p className="flex items-center gap-1 text-sm text-red-600">
          {dictionary.error_message.field_required}
        </p>
      )}
    </div>
  );
}
