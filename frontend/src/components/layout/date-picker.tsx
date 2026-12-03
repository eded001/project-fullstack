"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ptBR } from "react-day-picker/locale";
import { Field } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerProps {
  selected?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function DatePicker({
  selected,
  onChange,
  placeholder = "Selecione uma data",
  disabled = false,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const locale = ptBR;

  return (
    <Field className="mx-auto">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="justify-start font-normal"
              disabled={disabled}
            >
              {selected ? selected.toLocaleDateString(locale?.code, { day: "numeric", month: "long" }) : placeholder}
            </Button>
          }
        />
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={selected}
            defaultMonth={selected}
            captionLayout="dropdown"
            locale={locale}
            onSelect={(date) => {
              if (!date) return;
              const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate());
              onChange?.(normalized);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
}