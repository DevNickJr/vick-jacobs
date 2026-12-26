import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/app/services/admin.service";

export function useAdminSession() {
  return useQuery({
    queryKey: ["admin-session"],
    queryFn: adminService.checkSession,
  });
}

export function useAdminLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (password: string) => adminService.login(password),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-session"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    },
  });
}

export function useAdminLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: adminService.logout,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-session"] });
    },
  });
}

export function useAdminOverview(enabled: boolean) {
  return useQuery({
    queryKey: ["admin-overview"],
    queryFn: adminService.getOverview,
    enabled,
  });
}
