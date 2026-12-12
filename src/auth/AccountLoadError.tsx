import {isAxiosError} from "axios";
import Button from "../components/ui/button/Button.tsx";
import {getErrorMessage} from "../utils/error.ts";
import "./RequireAuth.css";

interface AccountLoadErrorProps {
    error: unknown;
    onRetry: () => void;
    retrying: boolean;
}

function AccountLoadError({error, onRetry, retrying}: AccountLoadErrorProps) {
    const serverUnreachable = isAxiosError(error) && !error.response;
    const message = serverUnreachable
        ? "Can't reach the ChoreQuest server. Check your connection or try again in a moment."
        : getErrorMessage(error, "Couldn't load your account.");

    return (
        <div className="auth-loading auth-error" role="alert">
            <p>{message}</p>
            <Button variant="dark" onClick={onRetry} disabled={retrying}>
                {retrying ? "Trying again…" : "Try again"}
            </Button>
        </div>
    );
}

export default AccountLoadError;
