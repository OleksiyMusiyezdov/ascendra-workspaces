import type { ReactNode } from "react";

type Variant =

    | "success"

    | "warning"

    | "destructive"

    | "secondary";


interface Props {

    children: ReactNode;

    variant?: Variant;

}


export default function Badge({

                                  children,

                                  variant = "secondary"

                              }: Props) {


    const variantClasses = {

        success:

            "bg-green-100 text-green-700",

        warning:

            "bg-yellow-100 text-yellow-700",

        destructive:

            "bg-red-100 text-red-700",

        secondary:

            "bg-slate-100 text-slate-700"

    }


    return (

        <span

            className={`

                inline-flex

                items-center

                rounded-full

                px-2.5

                py-1

                text-xs

                font-medium

                ${variantClasses[variant]}

            `}

        >

            {children}

        </span>

    )

}