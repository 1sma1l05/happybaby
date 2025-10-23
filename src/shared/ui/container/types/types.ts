import React from 'react'
import "./Container.scss"

export interface ContainerProps {
    children: React.ReactNode
    className?: string
    size: "sm" | "md" | "lg" | "xl"
}