import React from 'react';
/** @jsx jsx */
import { jsx } from 'theme-ui';
import { Container, Grid } from 'theme-ui';
import SectionHeader from 'components/section-header';
import FeatureCard from 'components/feature-card.js';
import Performance from 'assets/feature/flip-forward-energy-svgrepo-com.svg';
import Partnership from 'assets/feature/arch-svgrepo-com.svg';
import Subscription from 'assets/feature/set-square-measure-svgrepo-com.svg';
import Support from 'assets/feature/email-mail-svgrepo-com.svg';

const data = [
  {
    id: 1,
    // imgSrc: Performance,
    altText: 'Features of Our Arch Pad',
    title: 'Reversible',
    text:
      "It is interchangeable.  It can be used in either right or left shoe. IMPORTANT: (Letters R/L faces upward)",
  },
  {
    id: 2,
    // imgSrc: Partnership,
    altText: 'Cost',
    title: 'Lower Cost',
    text:
      'Lower cost than traditional orthotics',
  },
  {
    id: 3,
    // imgSrc: Subscription,
    altText: 'Construction',
    title: 'Construction',
    text:
      'Lightweight EVA construction, making them easy to maintain and replace',
  },
  {
    id: 4,
    // imgSrc: Support,
    altText: 'Prescription',
    title: 'Coverage',
    text:
      'No prescription required',
  },
];

export default function Feature() {
  return (
   <section sx={{ variant: 'section.feature'}} id='pricing'>
     <Container>
       <SectionHeader
        slogan="Innovative Inserts"
        title="Introducing the Our Arch Wing™ Insert:"
       />
       <Grid sx={styles.grid}>
         {data.map((item) => (
           <FeatureCard
            key={item.id}
            src={item.imgSrc}
            altText={item.altText}
            title={item.title}
            text={renderTextWithBold(item.text)}
           />
         ))}
       </Grid>
     </Container>
   </section>
  );
}

const renderTextWithBold = (text) => {
  return (
    <p>
      {text.split('IMPORTANT:').map((part, index) => (
        <React.Fragment key={index}>
          {index === 0 ? (
            part
          ) : (
            <strong key={index}>{part}</strong>
          )}
        </React.Fragment>
      ))}
    </p>
  );
};

const styles = {
  grid: {
    pt: [0, null, null, null, null, null, 2],
    px: [5, 6, 0, null, 7, 8, 7],
    gridGap: [
      '40px 0',
      null,
      '45px 30px',
      null,
      '60px 50px',
      '70px 50px',
      null,
      '80px 90px',
    ],
    gridTemplateColumns: ['repeat(1,1fr)', null, 'repeat(2,1fr)'],
  },
};
