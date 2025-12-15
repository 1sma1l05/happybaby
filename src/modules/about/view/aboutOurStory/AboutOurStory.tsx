import styles from './AboutOurStory.module.scss';
import OurStoryImageFirst from '../../../../shared/assets/images/our-story-image-first.jpg';
import classNames from 'classnames';
import { Container, Typography } from '@/shared/ui';

const fakeDataOurStory = [
  {
    id: 0,
    title: 'Our Story',
    text: 'Lorem ipsum dolor sit amet consectetur. Risus aenean volutpat vitae proin id eu diam sollicitudin quis. Donec in vulputate auctor et eget lectus at cras quis. Nec tellus purus sed porta sed tortor. Eu pulvinar amet elit aliquam ultrices tristique erat viverra lectus. Aliquam et in massa consectetur aliquam eu. Dictum enim enim massa amet. Malesuada fermentum dignissim mi adipiscing. Interdum adipiscing sit pulvinar nibh ac in. Aliquet in porta augue sapien vel. Sed sit consequat urna euismod sapien in et faucibus id. Nascetur amet congue porttitor sit tempor in in arcu congue. Odio faucibus orci fusce sed ornare ac scelerisque leo ante. Interdum adipiscing ac tincidunt lorem nulla. Feugiat vulputate nunc tellus ut hac et in. Aliquam varius dui nunc lectus massa varius mi. Egestas sit tellus eget sem nibh. Volutpat venenatis tincidunt condimentum at faucibus amet nisl. Eu gravida tellus diam cursus adipiscing id urna. Sit enim sed sit eu elit eget non tincidunt risus. Tristique a lectus amet at nisl in mauris adipiscing scelerisque. Parturient tortor convallis quam tincidunt interdum vitae. Aliquam tortor pulvinar morbi amet in tempor hac nibh non. Pellentesque vitae arcu morbi urna et donec. Quis viverra risus facilisis lectus eget nibh a. Sit vel gravida nisl fermentum in',
    image: OurStoryImageFirst,
  },
  {
    id: 1,
    title: 'Our Story',
    text: 'Lorem ipsum dolor sit amet consectetur. Risus aenean volutpat vitae proin id eu diam sollicitudin quis. Donec in vulputate auctor et eget lectus at cras quis. Nec tellus purus sed porta sed tortor. Eu pulvinar amet elit aliquam ultrices tristique erat viverra lectus. Aliquam et in massa consectetur aliquam eu. Dictum enim enim massa amet. Malesuada fermentum dignissim mi adipiscing. Interdum adipiscing sit pulvinar nibh ac in. Aliquet in porta augue sapien vel. Sed sit consequat urna euismod sapien in et faucibus id. Nascetur amet congue porttitor sit tempor in in arcu congue. Odio faucibus orci fusce sed ornare ac scelerisque leo ante. Interdum adipiscing ac tincidunt lorem nulla. Feugiat vulputate nunc tellus ut hac et in. Aliquam varius dui nunc lectus massa varius mi. Egestas sit tellus eget sem nibh. Volutpat venenatis tincidunt condimentum at faucibus amet nisl. Eu gravida tellus diam cursus adipiscing id urna. Sit enim sed sit eu elit eget non tincidunt risus. Tristique a lectus amet at nisl in mauris adipiscing scelerisque. Parturient tortor convallis quam tincidunt interdum vitae. Aliquam tortor pulvinar morbi amet in tempor hac nibh non. Pellentesque vitae arcu morbi urna et donec. Quis viverra risus facilisis lectus eget nibh a. Sit vel gravida nisl fermentum in',
    image: OurStoryImageFirst,
  },
];

export const AboutOurStory = () => {
  return (
    <section className={styles['our-story']}>
      <Container className={styles['our-story__container']}>
        {fakeDataOurStory.map((item) => (
          <div className={classNames(styles['our-story__block'], styles[`our-story__block--${item.id}`])}>
            <div className={styles['our-story__info']}>
              <Typography color='brown' variant='h3' weight='bold'>
                {item.title}
              </Typography>
              <Typography color='gray-950' variant='h5' weight='regular' className={styles['our-story__text']}>
                {item.text}
              </Typography>
            </div>
            <div className={styles['our-story__img']}>
              <img src={item.image} alt='img' />
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
};
