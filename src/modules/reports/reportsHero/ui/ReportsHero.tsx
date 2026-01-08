import styles from './Reports.module.scss';
import { HeroWrapper } from "@/components";
import { useReportsHero } from "../model";
import { Typography } from "@/shared/ui";

export const ReportsHero = () => {
    const { background, name } = useReportsHero();
    return (
        <HeroWrapper heroType='secondary' heroPage='about' background={background}>
            <div className={styles['reports-hero__content']}>
                <Typography color='white-100' variant='h1' weight='bold'>
                    {name}
                </Typography>
            </div>
        </HeroWrapper>
    )
};