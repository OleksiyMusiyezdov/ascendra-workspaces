interface Props {
    message?: string;
}

export default function ErrorState({
                                       message = "Something went wrong."
                                   }: Props) {

    return (

        <div className="rounded-xl border border-red-200 bg-red-50 p-8">

            <h2 className="text-lg font-semibold text-red-700">

                Error

            </h2>

            <p className="mt-2 text-red-600">

                {message}

            </p>

        </div>

    );

}