import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {Goal, GoalPatch} from "../../types/goal.ts";
import {apiClient} from "../../api/client.ts";

export function useUpdateGoal(householdId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({goalId, ...input}: GoalPatch & { goalId: string }) =>
            apiClient.patch<Goal>(`/api/goals/${goalId}`, input).then(res => res.data),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["goal", householdId]}),
    })
}
