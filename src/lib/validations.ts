import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(500).optional(),
  workspaceId: z.string().min(1),
});

export const taskSchema = z.object({
  title: z.string().min(2).max(150),
  description: z.string().max(500).optional(),
  projectId: z.string().min(1),
  creatorId: z.string().min(1),
});
