import { selectUsername } from "~/features/user/loginSlice";
import { useSelector } from "react-redux";


export default function Header({ children }: { children: string }) {
    const username = useSelector(selectUsername);
    return (
        <header className="grid grid-cols-2">
            <h1>{children}</h1>
            <span>{username}</span>
        </header>
    )
}
