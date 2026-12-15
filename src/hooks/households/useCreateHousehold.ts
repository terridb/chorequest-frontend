import {useMutation, useQueryClient} from "@tanstack/react-query";
import {apiClient} from "../../api/client.ts";
import type {Household, HouseholdInput} from "../../types/household.ts";

export function useCreateHousehold() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (input: HouseholdInput) =>
            apiClient.post<Household>('/api/households', input).then(res => res.data),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["me"]}),
    })
}
