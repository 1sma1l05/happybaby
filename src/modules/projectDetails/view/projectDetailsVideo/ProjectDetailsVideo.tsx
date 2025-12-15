import styles from './ProjectDetailsVideo.module.scss';
import { Container } from '@/shared/ui';

export const ProjectDetailsVideo = () => {
  return (
    <section className={styles['project-details-video']}>
      <Container>
        <div className={styles['project-details-video__video-wrapper']}>
          <iframe
            className={styles['project-details-video__video']}
            width='779'
            height='438'
            src='https://www.youtube.com/embed/NqcTkx4wDoE'
            title='Я РЖАЛ ПОЛ ЧАСА /Самые смешные смутьяны дети делают все что застряли'
            frameborder='0'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            referrerpolicy='strict-origin-when-cross-origin'
            allowfullscreen></iframe>
        </div>
      </Container>
    </section>
  );
};
