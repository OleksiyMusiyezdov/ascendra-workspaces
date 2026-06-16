import type { ButtonHTMLAttributes } from "react";

type ButtonVariant =
    | "primary"
    | "outline"
    | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {

    variant?: ButtonVariant;

}

export default function Button({

                                   children,

                                   variant = "primary",

                                   className = "",

                                   ...props

                               }: ButtonProps) {

    const variantClasses = {

        primary:

            "bg-slate-900 text-white hover:bg-slate-800",

        outline:

            "border border-slate-200 bg-white hover:bg-slate-50",

        danger:

            "bg-red-600 text-white hover:bg-red-700"

    }

    return (

        <button

            className={             `

                inline-flex

                items-center

                justify-center

                rounded-lg

                px-4

                py-2

                text-sm

                font-medium

                transition-colors

                disabled:pointer-events-none

                disabled:opacity-50

                ${variantClasses[variant]}

                ${className}                `

            }

            {...props}

        >

            {children}

        </button>

    )

}