import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { orpc, client } from "../lib/api";

export function useAdminMe() {
  return useQuery({ ...orpc.admin.me.queryOptions(), retry: false });
}

export function useAdminList(enabled: boolean) {
  return useQuery({ ...orpc.admin.list.queryOptions(), enabled, retry: false });
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: orpc.admin.list.queryKey() });
    qc.invalidateQueries({ queryKey: orpc.catalog.site.queryKey() });
  };
}

export function useAdminMutations() {
  const invalidate = useInvalidate();
  const done = { onSuccess: invalidate };
  return {
    saveSettings: useMutation({ mutationFn: client.admin.saveSettings, ...done }),
    saveCategory: useMutation({ mutationFn: client.admin.saveCategory, ...done }),
    deleteCategory: useMutation({ mutationFn: client.admin.deleteCategory, ...done }),
    saveProduct: useMutation({ mutationFn: client.admin.saveProduct, ...done }),
    deleteProduct: useMutation({ mutationFn: client.admin.deleteProduct, ...done }),
    savePromotion: useMutation({ mutationFn: client.admin.savePromotion, ...done }),
    deletePromotion: useMutation({ mutationFn: client.admin.deletePromotion, ...done }),
  };
}

/** Uploads an image through a presigned URL and returns its public URL. */
export async function uploadImage(file: File): Promise<string> {
  const { url, publicUrl } = await client.admin.presignUpload({
    filename: file.name,
    contentType: file.type as "image/png" | "image/jpeg" | "image/webp" | "image/gif",
  });
  const res = await fetch(url, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type, "x-amz-acl": "public-read" },
  });
  if (!res.ok) throw new Error("Falha no upload da imagem");
  return publicUrl;
}
