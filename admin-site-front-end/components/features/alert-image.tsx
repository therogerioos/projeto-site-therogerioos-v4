import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ImageUploadDialogProps {
  open: boolean;
  setOpen: (val: boolean) => void;
  onSelect: (path: string) => void;
}

export function ImageUploadDialog({ open, setOpen, onSelect }: ImageUploadDialogProps) {
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Aqui você define o caminho relativo da imagem
    const imagePath = `/${file.name}`;

    // chama a função do pai passando o caminho
    onSelect(imagePath);

    setOpen(false); // fecha o diálogo após selecionar
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Inserir Imagem</AlertDialogTitle>
        </AlertDialogHeader>

        <input type="file" accept="image/*" onChange={handleFileSelect} />

        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setOpen(false)}>Cancelar</AlertDialogCancel>
          <Button onClick={() => setOpen(false)}>Fechar</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
