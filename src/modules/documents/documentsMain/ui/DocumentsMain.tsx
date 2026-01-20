import styles from './DocumentsMain.module.scss';
import { Container } from "@/shared/ui";
import { DocumentsList } from "../components";

export const DocumentsMain = () => {
    return <div className={styles['documents-main']}>
        <Container>
            <DocumentsList />
        </Container>
    </div>
};

