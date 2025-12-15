"use client";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface LinkDialogProps {
  open: boolean;
  setOpen: (val: boolean) => void;
  onSelect: (url: string) => void;
  initialValue?: string;
}

export function LinkDialog({ open, setOpen, onSelect, initialValue = "" }: LinkDialogProps) {
  const [url, setUrl] = useState(initialValue);

  const handleConfirm = () => {
    if (!url) return;
    onSelect(url);
    setUrl(""); // limpa o input
    setOpen(false);
  };

  const handleCancel = () => {
    setUrl("");
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Inserir Link</AlertDialogTitle>
        </AlertDialogHeader>

        <Input
          type="text"
          placeholder="Cole a URL aqui"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="my-4 w-full"
        />

        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleCancel}>Cancelar</AlertDialogCancel>
          <Button onClick={handleConfirm}>Inserir Link</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
