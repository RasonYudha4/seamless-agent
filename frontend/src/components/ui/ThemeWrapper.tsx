import type { ReactNode, CSSProperties } from "react";
import { useUIStore } from "../../store/uiStore";

interface ThemeWrapperProps {
    children: ReactNode;
}

export default function ThemeWrapper({ children }: ThemeWrapperProps) {
    const { ui } = useUIStore();

    const style: CSSProperties = {
        backgroundColor: ui.backgroundColor,
        color: ui.color,
        fontSize: ui.fontSize,
        fontFamily: ui.fontFamily,
        borderRadius: ui.borderRadius,
        minHeight: "100vh",
        transition: "all 0.5s ease",
    };

    return (
        <div style={style} className="theme-wrapper">
            {children}
        </div>
    );
}