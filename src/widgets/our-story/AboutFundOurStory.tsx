import styles from './AboutFundOurStory.module.scss';
import { Container, Typography } from '@/shared/ui';
import { useResponsiveVariant } from '@/shared/lib/media/getResponsiveVariant';
import OurStoryImageFirst from '../../shared/assets/images/our-story-image-first.jpg';
import classNames from 'classnames';

export const OurStory = () => {
    return (
        <section className={styles['our-story']}>
            <Container className={styles['our-story__container']}>
                <div className={styles['our-story__block']}>
                    <div className={styles['our-story__info']}>
                        <Typography variant={useResponsiveVariant('h3', 'h2', 'h3')} weight='bold' className={styles['our-story__title']}>Our Story</Typography>
                        <Typography variant={useResponsiveVariant('bodyText1', 'bodyText1', 'text')} weight='regular' className={styles['our-story__text']}>
                            Lorem ipsum dolor sit amet consectetur. Risus aenean volutpat vitae proin id eu diam sollicitudin quis. Donec in vulputate auctor et eget lectus at cras quis. Nec tellus purus sed porta sed tortor. Eu pulvinar amet elit aliquam ultrices tristique erat viverra lectus. Aliquam et in massa consectetur aliquam eu. Dictum enim enim massa amet. Malesuada fermentum dignissim mi adipiscing. Interdum adipiscing sit pulvinar nibh ac in. Aliquet in porta augue sapien vel. Sed sit consequat urna euismod sapien in et faucibus id. Nascetur amet congue porttitor sit tempor in in arcu congue. Odio faucibus orci fusce sed ornare ac scelerisque leo ante. Interdum adipiscing ac tincidunt lorem nulla. Feugiat vulputate nunc tellus ut hac et in. Aliquam varius dui nunc lectus massa varius mi. Egestas sit tellus eget sem nibh. Volutpat venenatis tincidunt condimentum at faucibus amet nisl. Eu gravida tellus diam cursus adipiscing id urna. Sit enim sed sit eu elit eget non tincidunt risus. Tristique a lectus amet at nisl in mauris adipiscing scelerisque. Parturient tortor convallis quam tincidunt interdum vitae. Aliquam tortor pulvinar morbi amet in tempor hac nibh non. Pellentesque vitae arcu morbi urna et donec. Quis viverra risus facilisis lectus eget nibh a. Sit vel gravida nisl fermentum in
                        </Typography>
                    </div>
                    <div className={styles['our-story__img']}>
                        <img src={OurStoryImageFirst} alt="img" />
                    </div>
                </div>
                <div className={classNames(styles['our-story__block'], styles['our-story__block--down'])}>
                    <div className={styles['our-story__info']}>
                        <Typography variant={useResponsiveVariant('h3', 'h2', 'h3')} weight='bold' className={styles['our-story__title']}>Our Story</Typography>
                        <Typography variant={useResponsiveVariant('bodyText1', 'bodyText1', 'text')} weight='regular' className={styles['our-story__text']}>
                            Lorem ipsum dolor sit amet consectetur. Risus aenean volutpat vitae proin id eu diam sollicitudin quis. Donec in vulputate auctor et eget lectus at cras quis. Nec tellus purus sed porta sed tortor. Eu pulvinar amet elit aliquam ultrices tristique erat viverra lectus. Aliquam et in massa consectetur aliquam eu. Dictum enim enim massa amet. Malesuada fermentum dignissim mi adipiscing. Interdum adipiscing sit pulvinar nibh ac in. Aliquet in porta augue sapien vel. Sed sit consequat urna euismod sapien in et faucibus id. Nascetur amet congue porttitor sit tempor in in arcu congue. Odio faucibus orci fusce sed ornare ac scelerisque leo ante. Interdum adipiscing ac tincidunt lorem nulla. Feugiat vulputate nunc tellus ut hac et in. Aliquam varius dui nunc lectus massa varius mi. Egestas sit tellus eget sem nibh. Volutpat venenatis tincidunt condimentum at faucibus amet nisl. Eu gravida tellus diam cursus adipiscing id urna. Sit enim sed sit eu elit eget non tincidunt risus. Tristique a lectus amet at nisl in mauris adipiscing scelerisque. Parturient tortor convallis quam tincidunt interdum vitae. Aliquam tortor pulvinar morbi amet in tempor hac nibh non. Pellentesque vitae arcu morbi urna et donec. Quis viverra risus facilisis lectus eget nibh a. Sit vel gravida nisl fermentum in
                        </Typography>
                    </div>
                    <div className={styles['our-story__img']}>
                        <img src={OurStoryImageFirst} alt="img" />
                    </div>
                </div>
            </Container>
        </section>
    );
};

