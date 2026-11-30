import { useRouteError } from "react-router";

export default function Error() {
    const error = useRouteError() as { data: string };
    console.log(error); //check console for full content

    return (
        <>
            <h1>Page not found</h1>
            <p>{error.data}</p>
        </>
    )
}