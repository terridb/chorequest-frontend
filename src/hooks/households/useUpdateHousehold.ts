import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {Household, HouseholdInput} from "../../types/household.ts";
import {apiClient} from "../../api/client.ts";

export function useUpdateHousehold(householdId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: HouseholdInput) =>
            apiClient.patch<Household>(`/api/households/${householdId}`, input).then(res => res.data),
        onSuccess: (household) => {
            queryClient.setQueryData(["household", householdId], household);
            return queryClient.invalidateQueries({queryKey: ["household"]})
        }
    })
}