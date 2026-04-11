import classes from "./paragraph.module.css"

export default function Paragraph({ children }: { children: React.ReactNode }) {
    return <p className={classes.paragraph}>{children}</p>;
}