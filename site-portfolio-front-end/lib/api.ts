
import { Project, ProjetosPagination } from "@/components/types/project";
import { useQuery } from "@tanstack/react-query";

export function usePortfolio() {
  return useQuery<Project[]>({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const res = await fetch("/api/portfolio");
      if (!res.ok) throw new Error("Erro ao buscar portfolio");
      return res.json();
    },
    staleTime: 1000 * 60 * 30, // 30 minutos sem recarregar
    gcTime: 1000 * 60 * 60, // 1h em memória
  });
}

export function useProjectPage(slug: string) {
    return useQuery<Project>({
        queryKey: ["project", slug],
        queryFn: async () => {
            const res = await fetch(`/api/portfolio/${slug}`);
            if (!res.ok) throw new Error("Erro ao buscar projeto");
            return res.json();
        },
        staleTime: 1000 * 60 * 30,
        gcTime: 1000 * 60 * 60,
    });
}

export function useProjectPagination(page: number, limit: number) {
    return useQuery<ProjetosPagination>({
        queryKey: ["portfolio", page, limit],
        queryFn: async () => {
            const res = await fetch(`/api/portfolio/pagination?page=${page}&limit=${limit}`);
            if (!res.ok) throw new Error ("Erro ao buscar projetos");
            return res.json();
        },
        staleTime: 1000 * 60 * 30,
        gcTime: 1000 * 60 * 60,
    });
}

export function useTutoriaisPagination(page: number, limit: number) {
    return useQuery<ProjetosPagination>({
        queryKey: ["tutoriais", page, limit],
        queryFn: async () => {
            const res = await fetch(`/api/tutoriais/pagination?page=${page}&limit=${limit}`);
            if (!res.ok) throw new Error ("Erro ao buscar tutoriais");
            return res.json();
        },
        staleTime: 1000 * 60 * 30,
        gcTime: 1000 * 60 * 60,
    });
}

export function useCurriculoPage() {
  return useQuery<Project[]>({
    queryKey: ["curriculo"],
    queryFn: async () => {
      const res = await fetch("/api/curriculo");
      if (!res.ok) throw new Error("Erro ao buscar o curriculo");
      return res.json();
    },
    staleTime: 1000 * 60 * 30, // 30 minutos sem recarregar
    gcTime: 1000 * 60 * 60, // 1h em memória
  });
}

export function useAboutPage() {
  return useQuery<Project[]>({
    queryKey: ["about"],
    queryFn: async () => {
      const res = await fetch("/api/about");
      if (!res.ok) throw new Error("Erro ao buscar as informações sobre mim");
      return res.json();
    },
    staleTime: 1000 * 60 * 30, // 30 minutos sem recarregar
    gcTime: 1000 * 60 * 60, // 1h em memória
  });
}
